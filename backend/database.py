
import sqlite3
import os

from dotenv import load_dotenv

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "citizen_assistant.db")

# Load local environment variables
load_dotenv(os.path.join(BASE_DIR, ".env"))

DATABASE_URL = os.environ.get("DATABASE_URL")


class DatabaseConnection:
    """Provides compatible SQL execution for SQLite and PostgreSQL."""

    def __init__(self, connection, is_postgres=False):
        self.connection = connection
        self.is_postgres = is_postgres

    def execute(self, query, parameters=()):
        if self.is_postgres:
            query = query.replace("?", "%s")

        return self.connection.execute(query, parameters)

    def commit(self):
        self.connection.commit()

    def close(self):
        self.connection.close()

    def __getattr__(self, name):
        return getattr(self.connection, name)


def get_db_connection():

    if DATABASE_URL:
        import psycopg
        from psycopg.rows import dict_row

        connection = psycopg.connect(
            DATABASE_URL,
            row_factory=dict_row
        )

        return DatabaseConnection(connection, is_postgres=True)

    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")

    return DatabaseConnection(connection)


def init_db():

    connection = get_db_connection()

    try:
        if DATABASE_URL:

            # PostgreSQL users table
            connection.execute("""
                CREATE TABLE IF NOT EXISTS users (
                    id BIGSERIAL PRIMARY KEY,
                    full_name TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE,
                    phone TEXT,
                    district TEXT DEFAULT 'Yadgir',
                    password_hash TEXT NOT NULL,
                    role TEXT NOT NULL DEFAULT 'user',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)

            connection.execute("""
                ALTER TABLE users
                ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user'
            """)

            # PostgreSQL applications table
            connection.execute("""
                CREATE TABLE IF NOT EXISTS applications (
                    id BIGSERIAL PRIMARY KEY,
                    user_id BIGINT NOT NULL,
                    scheme_id TEXT NOT NULL,
                    scheme_name TEXT NOT NULL,
                    category TEXT DEFAULT 'Scholarships',
                    application_details TEXT,
                    status TEXT DEFAULT 'Submitted',
                    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id)
                )
            """)

            connection.execute("""
                ALTER TABLE applications
                ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'Scholarships'
            """)

        else:

            # SQLite users table
            connection.execute("""
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    full_name TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                    phone TEXT,
                    district TEXT DEFAULT 'Yadgir',
                    password_hash TEXT NOT NULL,
                    role TEXT NOT NULL DEFAULT 'user',
                    created_at TEXT DEFAULT CURRENT_TIMESTAMP
                )
            """)

            columns = [
                row["name"]
                for row in connection.execute(
                    "PRAGMA table_info(users)"
                ).fetchall()
            ]

            if "role" not in columns:
                connection.execute("""
                    ALTER TABLE users
                    ADD COLUMN role TEXT NOT NULL DEFAULT 'user'
                """)

            # Always create applications table
            connection.execute("""
                CREATE TABLE IF NOT EXISTS applications (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id INTEGER NOT NULL,
                    scheme_id TEXT NOT NULL,
                    scheme_name TEXT NOT NULL,
                    category TEXT DEFAULT 'Scholarships',
                    application_details TEXT,
                    status TEXT DEFAULT 'Submitted',
                    submitted_at TEXT DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id)
                )
            """)

            application_columns = [
                row["name"]
                for row in connection.execute(
                    "PRAGMA table_info(applications)"
                ).fetchall()
            ]

            if "category" not in application_columns:
                connection.execute("""
                    ALTER TABLE applications
                    ADD COLUMN category TEXT DEFAULT 'Scholarships'
                """)

        # Ensure email uniqueness is case-insensitive
        connection.execute("""
            CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower_unique
            ON users (LOWER(email))
        """)

        connection.commit()

    except Exception:
        connection.connection.rollback()
        raise

    finally:
        connection.close()
