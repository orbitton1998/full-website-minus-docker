import sqlite3



class Like :
    @staticmethod
    def get_db_connection() :
        # connection = sqlite3.connect("../Database/mydb.db")
        connection = sqlite3.connect("/app/database/mydb.db")
        connection.execute("PRAGMA foreign_keys = ON;")
        return connection
    
    @staticmethod
    def create_table() :
        with Like.get_db_connection() as connection :
            cursor = connection.cursor()


            sql= '''
            CREATE TABLE IF NOT exists "likes" (
            "user_id"	INTEGER NOT NULL,
            "vacation_id"	INTEGER NOT NULL,
            PRIMARY KEY("user_id","vacation_id"),
            FOREIGN KEY("user_id") REFERENCES "users"("user_id"),
            FOREIGN KEY("vacation_id") REFERENCES "vacations"("vacation_id")
            );
            '''

        cursor.execute(sql)
        cursor.close()

    @staticmethod
    def create(user_id , vacation_id) :  
        with Like.get_db_connection() as connection :
            cursor = connection.cursor() 
            try :
                sql = '''
                    INSERT INTO likes (user_id , vacation_id) VALUES (? , ?)
                '''
                cursor.execute(sql , (user_id , vacation_id))
                connection.commit()
                cursor.close()

                return{
                    'user_id' : user_id , 
                    'vacation_id' : vacation_id 
                }
            
            except sqlite3.IntegrityError as e:
                cursor.close()    
                return None
            
    @staticmethod
    def get_all():
        with Like.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from likes
            '''

            cursor.execute(sql)
            likes= cursor.fetchall()
            cursor.close()
            return[
                dict(
                    user_id = like[0] ,
                    vacation_id = like[1] ,
                    )
                for like in likes]
        
    @staticmethod
    def get_likes_by_user_id(user_id):
        with Like.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from likes where user_id = ?
            '''
            cursor.execute(sql , (user_id , ))
            likes = cursor.fetchall()
            cursor.close()

            if likes :
                return[
                dict(
                    user_id = like[0] ,
                    vacation_id = like[1] ,
                    )
                for like in likes]   
            return None


    @staticmethod
    def get_likes_by_vacation_id(vacation_id):
        with Like.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from likes where vacation_id = ?
            '''
            cursor.execute(sql , (vacation_id , ))
            likes = cursor.fetchall()
            cursor.close()

            if likes :
                return [dict(
                    user_id = like[0] ,
                    vacation_id = like[1]
                    )
                for like in likes ]
            return None
        


    @staticmethod
    def delete_from_likes(user_id ,vacation_id) : 
        with Like.get_db_connection() as connection :
            Cursor = connection.cursor()
            sql = '''
            select * from likes where user_id = ? and vacation_id = ?
            '''

            Cursor.execute(sql , (user_id , vacation_id))

            if not Cursor.fetchone() :
                Cursor.close()
                return None
            
            
            sql = '''
            delete from likes where user_id = ? and vacation_id = ?
            '''

            Cursor.execute(sql, (user_id , vacation_id))
            connection.commit()
            Cursor.close()
            return {'message' : 'User like is deleted successfully'}       


 

    