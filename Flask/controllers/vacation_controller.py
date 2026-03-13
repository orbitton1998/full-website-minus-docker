from flask import jsonify, request
from models.vacation import Vacation
from datetime import datetime
from werkzeug.utils import secure_filename
import os


UPLOAD_FOLDER = 'pictures'
ALLOWED_EXTENSIONS = {'png' , 'jpg' , 'jpeg'}


def allowed_file(filename) :
    return '.' in filename and filename.rsplit('.' , 1)[1].lower() in ALLOWED_EXTENSIONS

class VacationController :
    @staticmethod
    def create_vacation():
        data = request.get_json()
        print(data)
        fields = ['country_id' , 'vacation_description' , 'starting_date' , 'ending_date' , 'price' , 'name_of_picture_file']
        for key in fields:
            if key not in data:
                return jsonify({'error':"Missing required fields : " + key}), 400

        starting_date = datetime.strptime(data["starting_date"].strip() , "%d/%m/%Y").date()
        ending_date = datetime.strptime(data["ending_date"].strip() , "%d/%m/%Y").date()

        if starting_date > ending_date or starting_date < datetime.now().date(): 
            return jsonify({'error':"Time Zones are not valid"}), 400
        
        if data["price"] not in range(1 , 10001) :
            return jsonify({'error':"The Price is not in the range allowed"}), 400


        result = Vacation.create(
            data["country_id"] ,
            data["vacation_description"] ,
            starting_date , 
            ending_date , 
            data["price"] , 
            data["name_of_picture_file"] 
        )
        return jsonify(result)
        
    @staticmethod
    def upload_image() :
        try:
            if 'image' not in request.files :
                 return jsonify({'error': 'No image file provided'}), 400
        
            image = request.files['image']
            
            if image.filename == '':
                return jsonify({'error': 'No file selected'}), 400
            
            if not allowed_file(image.filename):
                return jsonify({'error': 'Invalid file type. Only JPG, JPEG, PNG allowed'}), 400
            
            # Validate file size (max 5MB)
            image.seek(0, os.SEEK_END)
            file_size = image.tell()
            image.seek(0)
            
            if file_size > 5 * 1024 * 1024:
                return jsonify({'error': 'File size must be less than 5MB'}), 400
            
            # Use original filename (sanitized for security)
            filename = secure_filename(image.filename)
            
            # Create pictures folder if needed
            if not os.path.exists(UPLOAD_FOLDER):
                os.makedirs(UPLOAD_FOLDER)
            
            # Save image with original name
            filepath = os.path.join(UPLOAD_FOLDER, filename)
            
            # Check if file already exists - overwrite it
            if os.path.exists(filepath):
                os.remove(filepath)
            
            image.save(filepath)
            
            print(f"Image uploaded: {filepath}")
            
            return jsonify({
                'message': 'Image uploaded successfully',
                'filename': filename,
                'url': f'http://localhost:5000/images/{filename}'
            }), 201
        
        except Exception as e:
            print(f"Error uploading image: {str(e)}")
            return jsonify({'error': str(e)}), 500

    @staticmethod
    def get_all_vacations():
        vacations = Vacation.get_all()
        return jsonify(vacations)
    
    @staticmethod
    def get_vacation(vacation_id):
        vacation = Vacation.get_by_id(vacation_id)
        if vacation is None:
            return jsonify({'error': "vacation not found"}), 404 
        return jsonify(vacation), 200
    
    @staticmethod
    def update_vacation(vacation_id) :
        data = request.get_json()
        print(data)
        fields = ['country_id' , 'vacation_description' , 'starting_date' , 'ending_date' , 'price']
        for key in fields:
            if key not in data:
                return jsonify({'error':"Missing required fields : " + key}), 400

        starting_date = datetime.strptime(data["starting_date"].strip() , "%d/%m/%Y").date()
        ending_date = datetime.strptime(data["ending_date"].strip() , "%d/%m/%Y").date()

        if starting_date > ending_date: 
            return jsonify({'error':"Time Zones are not valid"}), 400
        
        if data["price"] not in range(1 , 10001) :
            return jsonify({'error':"The Price is not in the range allowed"}), 400
        

        data["starting_date"] = starting_date
        data["ending_date"] = ending_date

      
        result = Vacation.update(vacation_id , **data)
        
        if result is None :
            return jsonify({'error': "Vacation not found"}) 
        return jsonify(result), 201
    

    @staticmethod
    def delete_vacation(vacation_id):
        # First, get the vacation to retrieve the image filename
        vacation = Vacation.get_by_id(vacation_id)
        
        if vacation is None:
            return jsonify({"error": "Vacation not found"}), 404
        
        # Store the image filename
        image_filename = vacation.get('name_of_picture_file')
        
        # Delete the vacation from database
        result = Vacation.delete(vacation_id)
        
        if result is None:
            return jsonify({"error": "Vacation not found"}), 404
        
        # If vacation was deleted successfully, delete the image file
        if image_filename:
            try:
                import os
                filepath = os.path.join('pictures', image_filename)
                
                if os.path.exists(filepath):
                    os.remove(filepath)
                    print(f"Image deleted: {filepath}")
            except Exception as e:
                print(f"Error deleting image file: {str(e)}")
                # Don't fail the whole operation if image deletion fails
        
        return jsonify(result), 200
    
    @staticmethod
    def delete_image(filename):
        try:
            import os
            
            filepath = os.path.join('pictures', filename)
            
            # Check if file exists
            if os.path.exists(filepath):
                os.remove(filepath)
                print(f"Image deleted: {filepath}")
                return jsonify({
                    'message': 'Image deleted successfully',
                    'filename': filename
                }), 200
            else:
                return jsonify({'error': 'Image file not found'}), 404
                
        except Exception as e:
            print(f"Error deleting image: {str(e)}")
            return jsonify({'error': str(e)}), 500
    
    

    