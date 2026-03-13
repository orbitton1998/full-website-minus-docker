import sqlite3


class Country :
    @staticmethod
    def get_db_connection() :
        # return sqlite3.connect("../Database/mydb.db")
        return sqlite3.connect('/app/database/mydb.db')
    
    @staticmethod
    def create_table() :
        with Country.get_db_connection() as connection :
            cursor = connection.cursor()


            sql= '''
                CREATE TABLE IF not exists "countries" (
                "country_id"	INTEGER NOT NULL,
                "country_name"	TEXT NOT NULL UNIQUE,
                PRIMARY KEY("country_id" AUTOINCREMENT)
            );
            '''

        cursor.execute(sql)
        cursor.close()

    @staticmethod
    def create(country_name) :  
        with Country.get_db_connection() as connection :
            cursor = connection.cursor() 
            try :
                sql = '''
                    INSERT INTO countries (country_name) VALUES (?)
                '''
                cursor.execute(sql , (country_name , ))
                country_id = cursor.lastrowid
                connection.commit()
                cursor.close()

                return{
                    'country_id' : country_id , 
                    'country_name' : country_name 
                }
            
            except sqlite3.IntegrityError as e:
                cursor.close()    
                return None
            
    @staticmethod
    def get_all():
        with Country.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from countries
            '''

            cursor.execute(sql)
            countries = cursor.fetchall()
            cursor.close()
            return[
                dict(
                    country_id = country[0] ,
                    country_name = country[1]
                )
                for country in countries]
        
    @staticmethod
    def get_by_id(country_id):
        with Country.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from countries where country_id = ?
            '''
            cursor.execute(sql , (country_id , ))
            country = cursor.fetchone()
            cursor.close()

            if country :
                return dict(
                    country_id = country[0] ,
                    country_name = country[1]
                )
            return None
        

    @staticmethod
    def delete(country_id) : 
        with Country.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from countries where country_id = ?
            '''

            cursor.execute(sql , (country_id , ))

            if not cursor.fetchone() :
                cursor.close()
                return None
            
            sql = '''
                SELECT * from vacations WHERE country_id = ?
            '''
            cursor.execute(sql, (country_id , ))
            all_vacations = cursor.fetchall()
            vacations = [dict(
                        vacation_id = vac[0] ,
                        country_id = vac[1]
                    )       
                for vac in all_vacations]     
            
            for v in vacations :
                sql = '''
                    DELETE from likes WHERE vacation_id = ?
                '''
                cursor.execute(sql ,(v["vacation_id"] , ))
                connection.commit()

            sql = '''
            delete from vacations where country_id = ?
            '''

            cursor.execute(sql, (country_id , ))
            connection.commit()

            
            sql = '''
            delete from countries where country_id = ?
            '''

            cursor.execute(sql, (country_id , ))
            connection.commit()
            cursor.close()
            return {'message' : f'Country {country_id} deleted successfully'}

    @staticmethod
    def get_by_name(country_name):
        with Country.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from countries where country_name = ?
            '''
            cursor.execute(sql , (country_name , ))
            country = cursor.fetchone()
            cursor.close()

            if country :
                return country[0]
            return None