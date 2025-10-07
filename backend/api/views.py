from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Q
import pandas as pd
from datetime import datetime
from .models import Cliente, Acao
from .serializers import (
    ClienteSerializer, ClienteListSerializer,
    AcaoSerializer
)


class ClienteViewSet(viewsets.ModelViewSet):
    """
    ViewSet para gerenciar clientes.
    Inclui funcionalidade de importação em lote via Excel.
    """
    queryset = Cliente.objects.all()
    permission_classes = [IsAuthenticated]
    
    def get_serializer_class(self):
        if self.action == 'list':
            return ClienteListSerializer
        return ClienteSerializer
    
    def get_queryset(self):
        queryset = Cliente.objects.all()
        
        # Filtro por status
        status_param = self.request.query_params.get('status', None)
        if status_param:
            queryset = queryset.filter(status=status_param)
        
        # Filtro por cidade
        cidade_param = self.request.query_params.get('cidade', None)
        if cidade_param:
            queryset = queryset.filter(cidade__icontains=cidade_param)
        
        # Busca geral
        search_param = self.request.query_params.get('search', None)
        if search_param:
            queryset = queryset.filter(
                Q(nome__icontains=search_param) |
                Q(email__icontains=search_param) |
                Q(empresa__icontains=search_param) |
                Q(telefone__icontains=search_param)
            )
        
        return queryset
    
    def perform_create(self, serializer):
        # Define o usuário responsável como o usuário atual
        serializer.save(usuario_responsavel=self.request.user)
    
    @action(detail=False, methods=['post'], url_path='upload-planilha')
    def upload_planilha(self, request):
        """
        Endpoint para upload de planilha Excel com clientes.
        Espera um arquivo Excel com as seguintes colunas:
        - nome (obrigatório)
        - email
        - telefone
        - empresa
        - endereco
        - cidade
        - estado
        - cep
        - status
        - origem
        - valor_potencial
        - observacoes
        """
        if 'file' not in request.FILES:
            return Response(
                {'error': 'Nenhum arquivo foi enviado.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        file = request.FILES['file']
        
        # Validar extensão do arquivo
        if not file.name.endswith(('.xlsx', '.xls')):
            return Response(
                {'error': 'Formato de arquivo inválido. Use .xlsx ou .xls'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            # Ler o arquivo Excel com pandas
            df = pd.read_excel(file)
            
            # Validar se a coluna 'nome' existe
            if 'nome' not in df.columns:
                return Response(
                    {'error': 'A planilha deve conter a coluna "nome".'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Contador de registros
            created_count = 0
            updated_count = 0
            errors = []
            
            # Processar cada linha da planilha
            for index, row in df.iterrows():
                try:
                    # Pular linhas sem nome
                    if pd.isna(row.get('nome')) or str(row.get('nome')).strip() == '':
                        continue
                    
                    # Preparar dados do cliente
                    cliente_data = {
                        'nome': str(row['nome']).strip(),
                        'email': str(row.get('email', '')).strip() if not pd.isna(row.get('email')) else '',
                        'telefone': str(row.get('telefone', '')).strip() if not pd.isna(row.get('telefone')) else '',
                        'empresa': str(row.get('empresa', '')).strip() if not pd.isna(row.get('empresa')) else '',
                        'endereco': str(row.get('endereco', '')).strip() if not pd.isna(row.get('endereco')) else '',
                        'cidade': str(row.get('cidade', '')).strip() if not pd.isna(row.get('cidade')) else '',
                        'estado': str(row.get('estado', '')).strip() if not pd.isna(row.get('estado')) else '',
                        'cep': str(row.get('cep', '')).strip() if not pd.isna(row.get('cep')) else '',
                        'status': str(row.get('status', 'lead')).strip() if not pd.isna(row.get('status')) else 'lead',
                        'origem': str(row.get('origem', '')).strip() if not pd.isna(row.get('origem')) else '',
                        'observacoes': str(row.get('observacoes', '')).strip() if not pd.isna(row.get('observacoes')) else '',
                    }
                    
                    # Valor potencial (tratar como número)
                    if 'valor_potencial' in row and not pd.isna(row['valor_potencial']):
                        try:
                            cliente_data['valor_potencial'] = float(row['valor_potencial'])
                        except (ValueError, TypeError):
                            cliente_data['valor_potencial'] = None
                    
                    # Tentar encontrar cliente existente por email ou nome
                    cliente = None
                    if cliente_data['email']:
                        cliente = Cliente.objects.filter(email=cliente_data['email']).first()
                    
                    if not cliente:
                        cliente = Cliente.objects.filter(nome=cliente_data['nome']).first()
                    
                    if cliente:
                        # Atualizar cliente existente
                        for key, value in cliente_data.items():
                            if value:  # Só atualiza se houver valor
                                setattr(cliente, key, value)
                        cliente.save()
                        updated_count += 1
                    else:
                        # Criar novo cliente
                        cliente = Cliente.objects.create(
                            usuario_responsavel=request.user,
                            **cliente_data
                        )
                        created_count += 1
                
                except Exception as e:
                    errors.append({
                        'linha': index + 2,  # +2 porque começa em 0 e tem cabeçalho
                        'erro': str(e)
                    })
            
            return Response({
                'success': True,
                'criados': created_count,
                'atualizados': updated_count,
                'total_processados': created_count + updated_count,
                'erros': errors
            }, status=status.HTTP_201_CREATED)
        
        except Exception as e:
            return Response(
                {'error': f'Erro ao processar arquivo: {str(e)}'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


class AcaoViewSet(viewsets.ModelViewSet):
    """
    ViewSet para gerenciar ações de contato.
    """
    queryset = Acao.objects.all()
    serializer_class = AcaoSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Acao.objects.all()
        
        # Filtro por cliente
        cliente_id = self.request.query_params.get('cliente', None)
        if cliente_id:
            queryset = queryset.filter(cliente_id=cliente_id)
        
        # Filtro por tipo
        tipo_param = self.request.query_params.get('tipo', None)
        if tipo_param:
            queryset = queryset.filter(tipo=tipo_param)
        
        # Filtro por resultado
        resultado_param = self.request.query_params.get('resultado', None)
        if resultado_param:
            queryset = queryset.filter(resultado=resultado_param)
        
        return queryset
    
    def perform_create(self, serializer):
        # Define o usuário atual como responsável pela ação
        serializer.save(usuario=self.request.user)
