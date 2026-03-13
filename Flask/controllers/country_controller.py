from flask import jsonify, request
from models.country import Country

class CountryController :
    @staticmethod
    def create_country():
        data = request.get_json()
        print(data)
        if 'country_name' not in data:
            return jsonify({'error':"Missing required field : country_name"}), 400
        

        result = Country.create(
            data["country_name"] 
        )
        return jsonify(result)
        
        
    @staticmethod
    def get_all_countries():
        countries = Country.get_all()
        return jsonify(countries)
    
    @staticmethod
    def get_country_by_id(country_id):
        country = Country.get_by_id(country_id)
        if country is None:
            return jsonify({'error': "country not found"}), 404 
        return jsonify(country), 200
    
    
    @staticmethod
    def delete_country(country_id) :
        result = Country.delete(country_id)
        
        if result is None :
            return jsonify({"error" : "Country not found"}) , 404
        return jsonify(result) , 201
    
    @staticmethod
    def get_country_by_name(country_name):
        country = Country.get_by_name(country_name)
        if country is None:
            return jsonify({'error': "Country not found"}), 404 
        return jsonify(country), 200

