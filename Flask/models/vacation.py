import sqlite3

class Vacation :
    @staticmethod
    def get_db_connection():
         # connection = sqlite3.connect("../Database/mydb.db")
        connection = sqlite3.connect("/app/database/mydb.db")
        connection.execute("PRAGMA foreign_keys = ON;")
        return connection

    
    @staticmethod
    def create_table() :
        with Vacation.get_db_connection() as connection :
            cursor = connection.cursor()


            sql= '''
                CREATE TABLE IF not exists "vacations" (
                "vacation_id"	INTEGER NOT NULL,
                "country_id"	INTEGER NOT NULL,
                "vacation_description"	TEXT NOT NULL,
                "starting_date"	DATE NOT NULL,
                "ending_date"	DATE NOT NULL,
                "price"	INTEGER NOT NULL,
                "name_of_picture_file"	TEXT NOT NULL,
                PRIMARY KEY("vacation_id" AUTOINCREMENT),
                FOREIGN KEY("country_id") REFERENCES "countries"("country_id")
            );

            '''

        cursor.execute(sql)
        cursor.close()

    @staticmethod
    def create(country_id , vacation_description , starting_date , ending_date , price , name_of_picture_file) :
       with Vacation.get_db_connection() as connection :
            cursor = connection.cursor() 
            try :
                sql = '''
                    INSERT INTO vacations (country_id , vacation_description , starting_date , ending_date , price , name_of_picture_file) VALUES (? , ? , ? , ? , ? , ?)
                '''
                cursor.execute(sql , (country_id , vacation_description , starting_date , ending_date , price , name_of_picture_file))
                vacation_id = cursor.lastrowid
                connection.commit()
                cursor.close()

                return{
                    'vacation_id' : vacation_id ,
                    'country_id' : country_id , 
                    'vacation_description' : vacation_description ,
                    'starting_date' : starting_date ,
                    'ending_date' : ending_date , 
                    'price' : price 
                }
            
            except sqlite3.IntegrityError as e:
                cursor.close()    
                return None
            
    @staticmethod
    def get_all():
        with Vacation.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            SELECT *
            FROM vacations
            ORDER BY julianday(
            substr(starting_date, 7, 4) || '-' ||
            substr(starting_date, 4, 2) || '-' ||
            substr(starting_date, 1, 2)
            );
            '''

            cursor.execute(sql)
            vacations = cursor.fetchall()
            cursor.close()
            return[
                dict(
                    vacation_id = vacation[0] ,
                    country_id = vacation[1] ,
                    vacation_description = vacation[2] ,
                    starting_date = vacation[3] , 
                    ending_date = vacation[4] , 
                    price = vacation[5] ,
                    name_of_picture_file = vacation[6]
                )
                for vacation in vacations]
        
    @staticmethod
    def get_by_id(vacation_id):
        with Vacation.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from vacations where vacation_id = ?
            '''
            cursor.execute(sql , (vacation_id , ))
            vacation = cursor.fetchone()
            cursor.close()

            if vacation :
                return dict(
                    vacation_id = vacation[0] ,
                    country_id = vacation[1] ,
                    vacation_description = vacation[2] ,
                    starting_date = vacation[3] , 
                    ending_date = vacation[4] , 
                    price = vacation[5] ,
                    name_of_picture_file = vacation[6]
                )
                
            return None
        
    @staticmethod
    def update(vacation_id , **kwargs) :
        with Vacation.get_db_connection() as connection :
            cursor = connection.cursor()
            try :
                sql = '''
                    select * from vacations where vacation_id = ?
                '''

                cursor.execute(sql , (vacation_id ,))
                if not cursor.fetchone():
                    cursor.close()
                    return None
                
                update_fields = []
                values = []
                for key , value in kwargs.items() :
                    if key == 'price' and value not in range(0 , 10001) :
                        cursor.close()
                        return None
                    update_fields.append(f"{key} = ?")
                    values.append(value)

                if not update_fields :
                    cursor.close()
                    return None
                    
                sql = f"UPDATE vacations SET {' , '.join(update_fields)} WHERE vacation_id = ?"
                values.append(vacation_id)
                print(sql)
                cursor.execute(sql , values)
                connection.commit()
                cursor.close()
                return {'message' : f'Vacation {vacation_id} updated successfully'}
            except sqlite3.IntegrityError :
                cursor.close()
                return None

    @staticmethod
    def delete(vacation_id) : 
        with Vacation.get_db_connection() as connection :
            Cursor = connection.cursor()
            sql = '''
            select * from vacations where vacation_id = ?
            '''

            Cursor.execute(sql , (vacation_id , ))

            if not Cursor.fetchone() :
                Cursor.close()
                return None
            
            sql = '''
            delete from likes where vacation_id = ?
            '''
            Cursor.execute(sql, (vacation_id , ))
            connection.commit()
            
            
            sql = '''
            delete from vacations where vacation_id = ?
            '''

            Cursor.execute(sql, (vacation_id , ))
            connection.commit()
            Cursor.close()
            return {'message' : f'Vacation {vacation_id} deleted successfully'}