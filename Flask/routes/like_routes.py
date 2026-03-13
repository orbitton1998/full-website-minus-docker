from flask import Blueprint 
from controllers.like_controller import LikeController

like_bp = Blueprint('likes', __name__)

@like_bp.route('/likes', methods=['POST'])
def create_like():
    return LikeController.create_like() 


@like_bp.route('/likes', methods=['GET'])
def get_all():
    return LikeController.get_all_likes() 


@like_bp.route('/likes/<int:user_id>/u',methods=['GET'])
def get_like_user_id(user_id):
    return LikeController.get_likes_by_user(user_id)

@like_bp.route('/likes/<int:vacation_id>/v',methods=['GET'])
def get_like_vacation_id(vacation_id):
    return LikeController.get_likes_by_vacation(vacation_id)


@like_bp.route('/likes/<int:user_id>/<int:vacation_id>', methods=['DELETE'])
def delete_like(user_id , vacation_id):
    return LikeController.delete_like(user_id , vacation_id)