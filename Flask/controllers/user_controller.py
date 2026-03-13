from flask import jsonify, request
from models.user import User
from werkzeug.security import generate_password_hash
import jwt 
import datetime
from models.role import Role


SECRET_KEY = "super_secret_key"

class UserController :
    @staticmethod
    def create_user():
        data = request.get_json()
        # print(data)
        fields = ['first_name','last_name', 'email', 'password']
        for key in fields:
            if key not in data:
                return jsonify({'error':"Missing required fields : " + key}), 400
            
        if User.is_email_exists(data["email"]) :
            return jsonify({'error':"This required email is already taken"}), 400

        if len(data["password"]) < 4 :
            return jsonify({'error':"Missing required password condition"}), 400
            
        if not UserController.is_email_valid(data["email"]) :
            return jsonify({'error':"Missing required email condition"}), 400


        result = User.create(
            data["first_name"] ,
            data["last_name"] ,
            data["email"] , 
            generate_password_hash(data["password"] )
        )

        payload = {
            "user_id" : result["user_id"] ,
            "role_id" : result["role_id"] ,
            "exp" : datetime.datetime.utcnow() + datetime.timedelta(hours=2)
        }

        token = jwt.encode(payload , SECRET_KEY , algorithm = "HS256")

        return jsonify({
            "message" : "Login successfully" ,
            "token" : token , 
            "user" : {
                "user_id" : result["user_id"], 
                "email" : result["email"] ,
                "role_id" : result["role_id"] ,
                "first_name" : result["first_name"] , 
                "last_name" : result["last_name"]
            } 
        }) , 201
        
        
    @staticmethod
    def get_all_users():
        users = User.get_all()
        return jsonify(users)
    
    @staticmethod
    def get_user(user_id):
        user = User.get_by_id(user_id)
        if user is None:
            return jsonify({'error': "user not found"}), 404 
        return jsonify(user), 200
    
    @staticmethod
    def update_user(user_id) :
        data = request.get_json()
        
        if not data : 
            return jsonify({'error' : 'no data provided'})
        for key , value in data.items():
            if key == "password" :
                data[key] = generate_password_hash(value)
        result = User.update(user_id , **data)
        
        if result is None :
            return jsonify({'error': "user not found"}) 
        return jsonify(result), 201
    
    @staticmethod
    def delete_user(user_id) :
        result = User.delete(user_id)
        
        if result is None :
            return jsonify({"error" : "User not found"}) , 404
        return jsonify(result) , 201
    

    @staticmethod
    def login_user() :
        data = request.get_json()
        
        fields = ['email', 'password']
        for key in fields:
            if key not in data:
                return jsonify({'error':"Missing required fields : " + key}), 400
        
        user = User.authenticate(data['email'] , data['password'])
        
        if not user : 
            return jsonify({'error' : 'Email or Password is incorrect'}) , 401
        
        payload = {
            "user_id" : user["user_id"] ,
            "role_id" : user["role_id"] ,
            "exp" : datetime.datetime.utcnow() + datetime.timedelta(hours=2)
        }

        token = jwt.encode(payload , SECRET_KEY , algorithm = "HS256")

        return jsonify({
            "message" : "Login successfully" ,
            "token" : token , 
            "user" : {
                "user_id" : user["user_id"], 
                "email" : user["email"] ,
                "role_id" : user["role_id"] ,
                "first_name" : user["first_name"] ,
                "last_name" : user["last_name"]
            } 
        }) , 200
       

    @staticmethod
    def email_exist(email):
        res = User.is_email_exists(email)
        if res :
            return jsonify(True), 200
        return jsonify(False), 400
    
    @staticmethod
    def is_email_valid(email):
        if email.count('@') != 1 :
            return False
        index1 = email.find('@')
        index2 = email.rfind('.')
        
        if index1 != 0 and index1+1 < index2 and email[index1+1].isalpha() and index2 !=len(email) -1 :
            return True
        return False

