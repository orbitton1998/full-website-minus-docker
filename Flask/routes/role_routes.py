from flask import Blueprint 
from controllers.role_controller import RoleController

role_bp = Blueprint('roles', __name__)


@role_bp.route('/roles/<string:role_name>',methods=['GET'])
def get_role(role_name):
    return RoleController.get_role(role_name)
