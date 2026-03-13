from rest_framework import serializers
from .models import Vacation , Country , Like , Role , User

class CountrySerializer(serializers.ModelSerializer) :
    class Meta :
        model = Country
        fields = ["country_id" , "country_name"]


class  RoleSerializer(serializers.ModelSerializer) :
    class Meta :
        model = Role
        fields = ["role_id" , "role_name"]


class UserSerializer(serializers.ModelSerializer) :
    role = RoleSerializer(read_only=True)
    role_id = serializers.PrimaryKeyRelatedField(
        queryset = Role.objects.all() , 
        source = 'role' ,
        write_only = True
    )
 
    class Meta :
        model = User
        fields = ["user_id" , "first_name" , "last_name" , "email" , "password" , "role" ,"role_id"]
        extra_kwargs = {
            'password' : {'write_only' : True}
        }
        read_only_fields = ['user_id' , 'role']



class VacationSerializer(serializers.ModelSerializer) :
    country = CountrySerializer(read_only = True)
    country_id = serializers.PrimaryKeyRelatedField(
        queryset = Country.objects.all() , 
        source = 'country' ,
        write_only = True
    )

    class Meta :
        model = Vacation
        fields = ["vacation_id" , "country" , "country_id" , "vacation_description" ,
                   "starting_date" , "ending_date" , "price" , "name_of_picture_file"]
        read_only_fields = ['vacation_id' , 'country']
    
    
     
class LikeSerializer(serializers.ModelSerializer) :
    user = UserSerializer(read_only = True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset = User.objects.all() , 
        source = 'user' ,
        write_only = True
    )

    vacation = VacationSerializer(read_only = True)
    vacation_id = serializers.PrimaryKeyRelatedField(
        queryset = Vacation.objects.all() , 
        source = 'vacation' , 
        write_only =  True
    )

    class Meta :
        model = Like
        fields = ["user","user_id" , "vacation" , "vacation_id"]
        read_only_fields = ['user' , 'vacation']




