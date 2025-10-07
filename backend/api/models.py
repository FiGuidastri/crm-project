from django.db import models
from django.contrib.auth.models import User


class Cliente(models.Model):
    # Informações básicas
    nome = models.CharField(max_length=255, verbose_name="Nome do Cliente")
    email = models.EmailField(blank=True, null=True, verbose_name="E-mail")
    telefone = models.CharField(max_length=20, blank=True, null=True, verbose_name="Telefone")
    empresa = models.CharField(max_length=255, blank=True, null=True, verbose_name="Empresa")
    
    # Endereço
    endereco = models.TextField(blank=True, null=True, verbose_name="Endereço")
    cidade = models.CharField(max_length=100, blank=True, null=True, verbose_name="Cidade")
    estado = models.CharField(max_length=2, blank=True, null=True, verbose_name="Estado")
    cep = models.CharField(max_length=10, blank=True, null=True, verbose_name="CEP")
    
    # Informações comerciais
    status = models.CharField(
        max_length=20,
        choices=[
            ('lead', 'Lead'),
            ('prospecto', 'Prospecto'),
            ('cliente', 'Cliente'),
            ('inativo', 'Inativo'),
        ],
        default='lead',
        verbose_name="Status"
    )
    origem = models.CharField(max_length=100, blank=True, null=True, verbose_name="Origem")
    valor_potencial = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        blank=True,
        null=True,
        verbose_name="Valor Potencial"
    )
    
    # Metadados
    data_cadastro = models.DateTimeField(auto_now_add=True, verbose_name="Data de Cadastro")
    data_atualizacao = models.DateTimeField(auto_now=True, verbose_name="Última Atualização")
    usuario_responsavel = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='clientes',
        verbose_name="Usuário Responsável"
    )
    observacoes = models.TextField(blank=True, null=True, verbose_name="Observações")

    class Meta:
        ordering = ['-data_cadastro']
        verbose_name = "Cliente"
        verbose_name_plural = "Clientes"

    def __str__(self):
        return self.nome


class Acao(models.Model):
    cliente = models.ForeignKey(
        Cliente,
        on_delete=models.CASCADE,
        related_name='acoes',
        verbose_name="Cliente"
    )
    tipo = models.CharField(
        max_length=20,
        choices=[
            ('ligacao', 'Ligação'),
            ('email', 'E-mail'),
            ('reuniao', 'Reunião'),
            ('proposta', 'Proposta'),
            ('negociacao', 'Negociação'),
            ('fechamento', 'Fechamento'),
            ('outro', 'Outro'),
        ],
        verbose_name="Tipo de Ação"
    )
    descricao = models.TextField(verbose_name="Descrição")
    data_acao = models.DateTimeField(verbose_name="Data da Ação")
    usuario = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name='acoes',
        verbose_name="Usuário"
    )
    resultado = models.CharField(
        max_length=20,
        choices=[
            ('positivo', 'Positivo'),
            ('negativo', 'Negativo'),
            ('neutro', 'Neutro'),
            ('pendente', 'Pendente'),
        ],
        default='pendente',
        verbose_name="Resultado"
    )
    data_criacao = models.DateTimeField(auto_now_add=True, verbose_name="Data de Criação")

    class Meta:
        ordering = ['-data_acao']
        verbose_name = "Ação"
        verbose_name_plural = "Ações"

    def __str__(self):
        return f"{self.tipo} - {self.cliente.nome} - {self.data_acao.strftime('%d/%m/%Y')}"
