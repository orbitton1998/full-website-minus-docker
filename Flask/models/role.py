import sqlite3


class Role :
    @staticmethod
    def get_db_connection() :
        # return sqlite3.connect("../Database/mydb.db")
        return sqlite3.connect('/app/database/mydb.db')
    
    @staticmethod
    def create_table() :
        with Role.get_db_connection() as connection :
            cursor = connection.cursor()


            sql= '''
            CREATE TABLE IF not exists "roles" (
            "role_id"	INTEGER NOT NULL,
            "role_name"	TEXT NOT NULL UNIQUE,
            PRIMARY KEY("role_id" AUTOINCREMENT)
            );
            '''

        cursor.execute(sql)
        cursor.close()

    @staticmethod
    def get_by_name(role_name):
        with Role.get_db_connection() as connection :
            cursor = connection.cursor()
            sql = '''
            select * from roles where role_name = ?
            '''
            cursor.execute(sql , (role_name , ))
            role = cursor.fetchone()
            cursor.close()

            if role :
                return role[0]
            return None
        