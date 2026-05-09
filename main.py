from datetime import timedelta

from fastapi import status, Depends, FastAPI, HTTPException
from fastapi.security import  OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from models import Base
from fastapi.middleware.cors import CORSMiddleware

import database
import models
import auth
import schemas

# Create all database tables defined in models
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

# CORS = Cross-Origin Resource Sharing:Allow frontend to call backend (different ports)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5500", "http://127.0.0.1:5500"],  # Your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/signup", response_model=schemas.UserResponse, status_code=status.HTTP_201_CREATED)
def create_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    """Register new user"""

    # Check if username exists
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Username already registered")
    
    # Hash password and save
    hashed_password = auth.get_hashed_password(user.password)
    new_user = models.User(username=user.username,
                           hashed_password = hashed_password)
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.post("/token")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    """Login and get JWT token"""
    user = db.query(models.User).filter(models.User.username == form_data.username).first()

    # Verify credentials
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"}
    )

    # Create token
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(data={"sub": user.username}, expires_delta=access_token_expires)
    
    return {"access_token": access_token, "token_type":"bearer"}


@app.get("/users/me", response_model=schemas.UserResponse)
def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    """Get current user profile"""
    return current_user

    
