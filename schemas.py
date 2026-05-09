from pydantic import BaseModel

class UserCreate(BaseModel):
    """Expected data when registering a new user"""
    username: str
    password: str

class UserResponse(BaseModel):
    """What the API returns to client"""
    id: str
    username: str

    # Allows Pydantic to work with SQLAlchemy ORM objects
    class Config:
        from_attributes = True