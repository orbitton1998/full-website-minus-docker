from flask import Flask, send_from_directory
from flask_cors import CORS
import os

from models.user import User
from routes.user_routes import user_bp

from models.role import Role
from routes.role_routes import role_bp

from models.country import Country
from routes.country_routes import country_bp

from models.vacation import Vacation
from routes.vacation_routes import vacation_bp

from models.like import Like
from routes.like_routes import like_bp

app = Flask(__name__)
# CORS(app,resources={r"/*" : {"origins" : "http://localhost:5173"}})
CORS(app)
app.register_blueprint(user_bp)
app.register_blueprint(role_bp)
app.register_blueprint(country_bp)
app.register_blueprint(vacation_bp)
app.register_blueprint(like_bp)

@app.route('/images/<filename>')
def serve_image(filename):
    print(f"Requested image: {filename}") 
    print(f"Images folder path: {os.path.join(os.getcwd(), 'images')}")  
    return send_from_directory('pictures', filename)

User.create_table()
Role.create_table()
Country.create_table()
Vacation.create_table()
Like.create_table()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)