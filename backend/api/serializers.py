from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Cliente, Acao

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']
        
class AcaoSerializer(serializers.ModelSerializer):
    usuario = UserSerializer(read_only=True)
    
    class Meta:
        model = Acao
        fields = [
            'id', 'cliente', 'tipo', 'descricao', 'data_acao',
            'usuario', 'resultado', 'data_criacao'
        ]
        read_only_fields = ['data_criacao', 'usuario']


class ClienteSerializer(serializers.ModelSerializer):
    usuario_responsavel = UserSerializer(read_only=True)
    usuario_responsavel_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(), 
        source='usuario_responsavel', 
        write_only=True,
        required=False
    )
    acoes = AcaoSerializer(many=True, read_only=True)
    total_acoes = serializers.SerializerMethodField()
    
    class Meta:
        model = Cliente
        fields = [
            'id', 'nome', 'email', 'telefone', 'empresa',
            'endereco', 'cidade', 'estado', 'cep',
            'status', 'origem', 'valor_potencial',
            'usuario_responsavel', 'usuario_responsavel_id',
            'observacoes', 'data_cadastro', 'data_atualizacao',
            'acoes', 'total_acoes'
        ]
        read_only_fields = ['data_cadastro', 'data_atualizacao']
        
    def get_total_acoes(self, obj):
        return obj.acoes.count()
    
class ClienteListSerializer(serializers.ModelSerializer):
    usuario_responsavel = UserSerializer(read_only=True)
    
    class Meta:
        model = Cliente
        fields = [
            'id', 'nome', 'email', 'telefone', 'empresa',
            'cidade', 'estado', 'status', 'origem',
            'usuario_responsavel', 'data_cadastro'
        ]
