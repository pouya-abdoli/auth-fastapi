from sqlalchemy import Column, String
from sqlalchemy.orm import declarative_base
import uuid

# Base class for all ORM models (creates database tables)
Base = declarative_base()

class User(Base):
    """Database model for 'users' table"""
    __tablename__ = "users"

    # UUID primary key
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()), index=True)

    # Unique username with index for fast queries
    username = Column(String, unique=True, index=True)

    # Bcrypt hashed password
    hashed_password = Column(String)