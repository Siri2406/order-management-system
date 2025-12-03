from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.orm import declarative_base
import os
from dotenv import load_dotenv

load_dotenv()
Base = declarative_base()

userName=os.getenv('DB_USERNAME')
password=os.getenv('DB_PASSWORD')
host=os.getenv('HOST')
port=os.getenv('PORT')
db_name=os.getenv('DB_NAME')

DATABASE_URL = f'mysql+pymysql://{userName}:{password}@{host}:{port}/{db_name}'


engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)

def get_db():
    db=SessionLocal()
    try:
        yield db
    finally:
        db.close()

