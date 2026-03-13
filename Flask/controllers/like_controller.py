from flask import jsonify, request
from models.like import Like

class LikeController :
    @staticmethod
    def create_like():
        data = request.get_json()
        print(data)
        fields = ['user_id' , 'vacation_id']
        for key in fields:
            if key not in data:
                return jsonify({'error':"Missing required fields : " + key}), 400
            

        result = Like.create(
            data["user_id"] ,
            data["vacation_id"] ,
        )
        return jsonify(result)
        
        
    @staticmethod
    def get_all_likes():
        likes = Like.get_all()
        return jsonify(likes)
    
    @staticmethod
    def get_likes_by_user (user_id):
        likes = Like.get_likes_by_user_id(user_id)
        if likes is None:
            return jsonify({'error': "like not found"}), 404 
        return jsonify(likes), 200
    
    @staticmethod
    def get_likes_by_vacation (vacation_id):
        likes = Like.get_likes_by_vacation_id(vacation_id)
        if likes is None or len(likes) == 0:
            return jsonify([]), 200 
        return jsonify(likes), 200


    @staticmethod
    def delete_like(user_id , vacation_id) :
        result = Like.delete_from_likes(user_id , vacation_id)
        
        if result is None :
            return jsonify({"error" : "like not found"}) , 404
        return jsonify(result) , 201
    

   
    

