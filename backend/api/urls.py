from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ClienteViewSet, AcaoViewSet
from .authentication import (
    CustomObtainAuthToken,
    register_user,
    logout_user,
    user_profile
)

# Configurar o router
router = DefaultRouter()
router.register(r'clientes', ClienteViewSet, basename='cliente')
router.register(r'acoes', AcaoViewSet, basename='acao')

urlpatterns = [
    # Rotas do router
    path('', include(router.urls)),
    
    # Rotas de autenticação
    path('auth/login/', CustomObtainAuthToken.as_view(), name='api-login'),
    path('auth/register/', register_user, name='api-register'),
    path('auth/logout/', logout_user, name='api-logout'),
    path('auth/profile/', user_profile, name='api-profile'),
]
