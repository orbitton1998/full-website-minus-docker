import sqlite3
from werkzeug.security import check_password_hash
from models.role import Role

class User :
    @staticmethod
    def get_db_connection() :
        # return sqlite3.connect("../Database/mydb.db")
        return sqlite3.connect('/app/database/mydb.db')
    
    @staticmethod
    def create_table() :
        with User.get_db_connection() as connection :
            cursor = connection.cursor()


            sql= '''
            CREATE TABLE IF not exists "users" (
            "user_id"	INTEGER NOT NULL,
            "first_name"	TEXT NOT NULL,
            "last_name"	TEXT NOT NULL,
            "email"	TEXT NOT NULL UNIQUE,
            "password"	TEXT NOT NULL,
            "role_id"	INTEGER NOT NULL,
            PRIMARY KEY("user_id" AUTOINCREMENT),
            FOREIGN KEY("role_id") REFERENCES "roles"("role_id")
        );
        '''

        cursor.execute(sql)
        cursor.close()

    @staticmethod
    def create(first_name , last_name , email , password) :  
        with User.get_db_connection() as connection :
            cursor = connection.cursor() 
            role_id = Role.get_by_name("User")
            try :
                sql = '''
                    INSERT INTO users (first_name , last_name , email , password , role_id) VALUES (? , ? , ? , ? , ? )
                '''
                cursor.execute(sql , (first_name , last_name , email , password , role_id))
                user_id = cursor.lastrowid
                connection.commit()
                cursor.close()

                return{
                    'user_id' : user_id , 
                    'first_name' : first_name ,
                    'last_name' : last_name ,
                    'email' : email , 
                    'role_id' : role_id
                }
            
            except sqlite3.IntegrityError as e:
                cursor.close()    
                return None
            
    @staticmethod
    def get_all():
        with User.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from users
            '''

            cursor.execute(sql)
            users = cursor.fetchall()
            cursor.close()
            return[
                dict(
                    user_id = user[0] ,
                    first_name = user[1] ,
                    last_name = user[2] ,
                    email = user[3] , 
                    role_id = user[5]
                )
                for user in users]
        
    @staticmethod
    def get_by_id(user_id):
        with User.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from users where user_id = ?
            '''
            cursor.execute(sql , (user_id , ))
            user = cursor.fetchone()
            cursor.close()

            if user :
                return dict(
                    user_id = user[0] ,
                    first_name = user[1] ,
                    last_name = user[2] , 
                    email = user[3] , 
                    role_id = user[5]
                )
            return None
        
    @staticmethod
    def update(user_id , **kwargs) :
        with User.get_db_connection() as connection :
            cursor = connection.cursor()
            try :
                sql = '''
                    select * from users where user_id = ?
                '''
                cursor.execute(sql , (user_id ,))
                if not cursor.fetchone():
                    cursor.close()
                    return None
                
                update_fields = []
                values = []
                for key , value in kwargs.items() :
                    if key == 'role_id' :
                        cursor.close()
                        return None
                    update_fields.append(f"{key} = ?")
                    values.append(value)

                if not update_fields :
                    cursor.close()
                    return None
                    
                sql = f"UPDATE users SET {' , '.join(update_fields)} WHERE user_id = ?"
                values.append(user_id)
                cursor.execute(sql , values)
                connection.commit()
                cursor.close()
                
                return {'message' : f'User {user_id} updated successfully'}
            except sqlite3.IntegrityError :
                cursor.close()
                return None

    @staticmethod
    def delete(user_id) : 
        with User.get_db_connection() as connection :
            Cursor = connection.cursor()
            sql = '''
            select * from users where user_id = ?
            '''

            Cursor.execute(sql , (user_id , ))

            if not Cursor.fetchone() :
                Cursor.close()
                return None
            
            sql = '''
            delete from likes where user_id = ?
            '''
            Cursor.execute(sql, (user_id , ))
            connection.commit()
            

            sql = '''
            delete from users where user_id = ?
            '''

            Cursor.execute(sql, (user_id , ))
            connection.commit()
            Cursor.close()
            return {'message' : f'User {user_id} deleted successfully'}

    @staticmethod
    def is_email_exists(email):
        with User.get_db_connection() as connection :
            # print("Checking email:", email)

            cursor = connection.cursor()
            sql = '''
            select * from users where email = ?
            '''
            cursor.execute(sql , (email , ))
            user = cursor.fetchone()
            cursor.close()

            if user is not None:
                return True
            return False

    @staticmethod
    def authenticate(email , password) :
        with User.get_db_connection() as connection :
            cursor = connection.cursor()
            sql =  '''
            select * from users where email = ?
            '''
            
            cursor.execute(sql, (email , ))
            user = cursor.fetchone()
            cursor.close()

            if user and check_password_hash(user[4] , password) :
                return {
                    'user_id' :  user[0] , 
                    'first_name' : user[1] ,
                    'last_name' : user[2] , 
                    'email' : user[3] , 
                    'role_id' : user[5] 
                }

            return None                      
