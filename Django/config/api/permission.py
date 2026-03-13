from rest_framework.permissions import BasePermission
from rest_framework.exceptions import AuthenticationFailed
import jwt 
from django.conf import settings
from .models import User

class IsAdminUser(BasePermission) :
    """
    Custom permission to only allow admin users
    """

    def has_permission(self, request, view):
        auth_header = request.headers.get('Authorization')
        print(auth_header)

        if not auth_header or not auth_header.startswith('Bearer ') :
            return False
        
        token = auth_header.split(' ')[1]

        try :
            payload = jwt.decode(token , settings.SECRET_KEY , algorithms = ['HS256'])
            print(payload)

            if payload.get('role_id')!= 1 :
                return False
            

            request.user_id = payload.get('user_id')
            request.user_email = payload.get('email')

            return True
        
        except jwt.ExpiredSignatureError : 
            raise AuthenticationFailed('Token has expired')
        except jwt.InvalidTokenError :
            raise AuthenticationFailed('Invalid Token') 