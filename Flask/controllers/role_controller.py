from flask import jsonify
from models.role import Role

class RoleController :    
    @staticmethod
    def get_role(role_name):
        role = Role.get_by_name(role_name)
        if role is None:
            return jsonify({'error': "role not found"}), 404 
        return jsonify(role), 200
    
    
