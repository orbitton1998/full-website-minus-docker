from django.shortcuts import render

from rest_framework.decorators import api_view , permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from werkzeug.security import check_password_hash
from django.db.models import Count
from rest_framework import status
from datetime import date , datetime, timedelta
from .models import User , Vacation , Like ,Country
from .serializers import UserSerializer
from .permission import IsAdminUser
import jwt
from django.conf import settings



@api_view(['POST'])
def login(request) :
    """
    Login route - only for admins
    Expects email and password
    """
    email = request.data.get("email")
    password = request.data.get("password")

    if not email or not password :
        return Response(
            {"error" : "Email and password are required"} ,
            status = status.HTTP_400_BAD_REQUEST
        )
    
    try : 
        user = User.objects.select_related('role').get(email = email)

        if user.role.role_name != "Admin" :
            return Response(
            {"error" : "Access Denied! Admins Only"} ,
            status = status.HTTP_403_FORBIDDEN
        )

        if check_password_hash(user.password , password) :
            payload = {
                "user_id" : user.user_id ,
                "role_id" : user.role.role_id ,
                "exp" : datetime.utcnow() + timedelta(hours=2)
            }

            token = jwt.encode(payload , settings.SECRET_KEY , algorithm = "HS256")

            serializer = UserSerializer(user)

            return Response({
                "message" : "Login successful" ,
                "token" : token ,
                "user" : serializer.data
            } , status = status.HTTP_200_OK)

        else :
            return Response(
            {"error" : "invalid password"} ,
            status = status.HTTP_401_UNAUTHORIZED
        )

    except User.DoesNotExist :
        return Response(
            {"error" : "No User Found "} ,
            status = status.HTTP_401_UNAUTHORIZED
        )
    
@api_view(['POST'])
def logout(request) :
    """
    Logout route
    In a token-based system , the frontend should delete the token
    """
    return Response(
        {"message" : "Logout successful"} ,
        status = status.HTTP_200_OK
    )


@api_view(['GET'])
@permission_classes([IsAdminUser])
def vacation_stats(request) :
    """
    Returns vacation counts by statues : past , ongoing , and future
    ADMIN ONLY
    """
    today = date.today()

    past_vacations = Vacation.objects.filter(ending_date__lt=today).count()


    on_going_vacations = Vacation.objects.filter(
        starting_date__lt=today ,
        ending_date__gte = today
    ).count()


    future_vacations = Vacation.objects.filter(starting_date__gt=today).count()

    return Response({
        "past_vacations" : past_vacations ,
        "on_going_vacations" : on_going_vacations ,
        "future_vacations" : future_vacations 
    } , status = status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def user_stats(request):
    """
    Return total number of user in the system
    ADMIN ONLY
    """

    total_user = User.objects.count()

    return Response({
        "total_users" : total_user
    } , status = status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def like_stats(request) :
    """
    Returns total number of likes in the system
    ADMIN ONLY    
    """

    total_likes = Like.objects.count()

    return Response({
        "total_likes" : total_likes
    } , status = status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([IsAdminUser])
def likes_by_destination(request) :
    """
    Returns array of likes distribution by vacation destination
    ADMIN ONLY
    """

    likes_data = Like.objects.values(
        'vacation__country__country_name',
        'vacation__name_of_picture_file'

    ).annotate(
        likes = Count('vacation')
    ).order_by('-likes')


    result = [
        {
            "destination" : f"{item['vacation__country__country_name']} - {item['vacation__name_of_picture_file'].split('.')[0]}",
            "likes" : item['likes']
        }
        for item in likes_data
    ]

    return Response(result , status = status.HTTP_200_OK)