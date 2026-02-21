from django.urls import path

from .views import (
    CreateUserView,
    CustomTokenRefreshView,
    LoginView,
    LogoutView,
    ShowUserView,
)

urlpatterns = [
    path("register/", CreateUserView.as_view(), name="register-user"),
    path("me/", ShowUserView.as_view(), name="show-user"),
    path("login/", LoginView.as_view(), name="user-login"),
    path("logout/", LogoutView.as_view(), name="user-logout"),
    path("refresh/", CustomTokenRefreshView.as_view(), name="token-refresh"),
]
