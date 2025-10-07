from django.contrib import admin
from .models import Cliente, Acao

@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    list_display = ['nome', 'email', 'empresa', 'status', 'cidade', 'data_cadastro']
    list_filter = ['status', 'estado', 'data_cadastro']
    search_fields = ['nome', 'email', 'empresa', 'telefone']
    date_hierarchy = 'data_cadastro'
    readonly_fields = ['data_cadastro', 'data_atualizacao']
    
    fieldsets = (
        ('Informações Básicas', {
            'fields': ('nome', 'email', 'telefone', 'empresa')
        }),
        ('Endereço', {
            'fields': ('endereco', 'cidade', 'estado', 'cep')
        }),
        ('Informações Comercial', {
            'fields': ('status', 'origem', 'valor_potencial', 'usuario_responsavel')
        }),
        ('Observações', {
            'fields': ('observacoes',)
        }),
        ('Metadados', {
            'fields': ('data_cadastro', 'data_atualizacao'),
            'classes': ('collapse',)
        })
    )
    
@admin.register(Acao)
class AcaoAdmin(admin.ModelAdmin):
    list_display = ['cliente', 'tipo', 'data_acao', 'usuario', 'resultado']
    list_filter = ['tipo', 'resultado', 'data_acao']
    search_fields = ['cliente__nome', 'descricao']
    date_hierarchy = 'data_acao'
    readonly_fields = ['data_criacao']
    
    fieldsets = (
        ('Informações da Ação', {
            'fields': ('cliente', 'tipo', 'descricao', 'data_acao')
        }),
        ('Resultado', {
            'fields': ('resultado', 'usuario')
        }),
        ('Metadados', {
            'fields': ('data_criacao',),
            'classes': ('collapse',)
        }),
    )
