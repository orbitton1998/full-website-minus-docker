from django.urls import path
from . import views

urlpatterns = [
    path('login/' , views.login , name = 'api-login') ,
    path('logout/' ,  views.logout , name='logout') ,


    path('stats/vacations/' ,  views.vacation_stats , name='vacation_stats') ,
    path('stats/users/' ,  views.user_stats , name='user_stats') ,
    path('stats/likes/' ,  views.like_stats , name='like_stats') ,
    path('stats/likes-by-destination/' ,  views.likes_by_destination , name='likes_by_destination') ,
    
]
