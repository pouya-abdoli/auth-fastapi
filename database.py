from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# PostgreSQL connection
engine = create_engine("postgresql://postgres:12345678@localhost/sql_app")

# Session maker
SessionLocal = sessionmaker(autoflush=False, bind=engine)

def get_db():
    """Dependancy: provides a DB session, auto-closes when request ends"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
