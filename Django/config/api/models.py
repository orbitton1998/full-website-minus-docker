from django.db import models


class Country(models.Model) :
    country_id = models.AutoField(primary_key=True)
    country_name = models.CharField(max_length=255, unique=True)

    class Meta :
        db_table = 'countries'
        managed = False

    def __str__(self):
        return self.country_name
 

class Role(models.Model) :
    role_id = models.AutoField(primary_key=True)
    role_name = models.CharField(max_length=255, unique=True)

    class Meta :
        db_table = 'roles'
        managed = False

    def __str__(self):
        return self.role_name
    

class User(models.Model) :
    user_id =models.AutoField(primary_key=True)
    first_name = models.CharField(max_length=80)
    last_name  = models.CharField(max_length=80)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=80)
    role = models.ForeignKey(Role  , on_delete=models.PROTECT, db_column="role_id" , related_name='users')

    class Meta :
        db_table = 'users'
        managed = False
    
    def __str__(self):
        return f"{self.first_name} {self.last_name}"
    
class Vacation(models.Model) :
    vacation_id = models.AutoField(primary_key=True)
    country = models.ForeignKey(Country , on_delete=models.PROTECT , db_column="country_id" , related_name='vacations')
    vacation_description = models.CharField(max_length=255)
    starting_date = models.DateField()
    ending_date = models.DateField()
    price = models.DecimalField(max_digits=10 , decimal_places=2)
    name_of_picture_file = models.CharField(max_length=255)

    class Meta :        
        db_table = 'vacations'
        managed = False
        ordering = ['-starting_date']

    def __str__(self):
        return f"{self.country.county_name} - {self.vacation_description}"

class Like(models.Model) :
    user = models.ForeignKey(User , on_delete=models.PROTECT , db_column="user_id" , related_name='likes')
    vacation = models.ForeignKey(Vacation , on_delete=models.PROTECT , db_column="vacation_id" , related_name='likes')

    class Meta :
        db_table = 'likes'
        managed = False
        unique_together = ['user' , 'vacation']

    def __str__(self):
        return f"{self.user} Likes - {self.vacation}"

