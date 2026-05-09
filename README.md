# Modern Auth System

A full-stack authentication system built with **FastAPI** (Backend) and **Vanilla JavaScript** (Frontend). It implements secure user registration, login, and protected routes using JWT (JSON Web Tokens) and bcrypt for password hashing.

## 🚀 Tech Stack

- **Backend**: FastAPI, PostgreSQL, SQLAlchemy, JWT, bcrypt
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Database**: PostgreSQL

## 📂 Project Structure

```text
├── frontend/
│   ├── index.html
│   ├── javascript.js
│   └── style.css
├── auth.py
├── database.py
├── main.py
├── models.py
├── schemas.py
└── requirements.txt
```

## 🛠️ Quick Start

Follow these steps to get the application running locally.

### 1. Install Dependencies

Ensure you have Python installed, then install the required packages:

```bash
pip install fastapi uvicorn sqlalchemy python-jose[cryptography] passlib[bcrypt]
```

### 2. Setup PostgreSQL

Create a new database for the application.

```sql
CREATE DATABASE sql_app;
-- Default credentials: postgres / 12345678
```

*Note: Ensure your PostgreSQL server is running and accessible.*

### 3. Run Backend

Start the FastAPI server:

```bash
uvicorn main:app --reload --port 8000
```

### 4. Serve Frontend

Open a new terminal, navigate to the frontend directory, and start the static file server:

```bash
cd frontend
python -m http.server 5500
```

### 5. Access the Application

- **Frontend**: [http://localhost:5500](http://localhost:5500)
- **API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

## 🔌 API Endpoints

| Method | Endpoint      | Description                  |
|--------|---------------|------------------------------|
| POST   | `/signup`     | Register a new user          |
| POST   | `/token`      | Login and receive JWT token  |
| GET    | `/users/me`   | Get current user info (Auth required) |

## ⚙️ Configuration Files

### `auth.py` - Authentication Settings
```python
SECRET_KEY = "my-super-secret-key"  # ⚠️ Change this!
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30
```

### `database.py` - Database Connection
```python
DATABASE_URL = "postgresql://postgres:12345678@localhost/sql_app"
```

### `main.py` - CORS Settings
```python
allow_origins = ["http://localhost:5500", "http://127.0.0.1:5500"]
```

### Frontend API URL (`javascript.js`)
```javascript
const API_URL = "http://localhost:8000";
```

## 🗄️ Database Schema

### Users Table

| Column              | Type       | Description                  |
|---------------------|------------|------------------------------|
| `id`                | String(36) | UUID primary key             |
| `username`          | String     | Unique, indexed              |
| `hashed_password`   | String     | Encrypted password           |

## 📦 Response Models

### UserResponse
```json
{
  "id": "uuid-string",
  "username": "string"
}
```

### TokenResponse
```json
{
  "access_token": "jwt-token-string",
  "token_type": "bearer"
}
```


## 📚 Documentation URLs

- **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc**: [http://localhost:8000/redoc](http://localhost:8000/redoc)
- **Frontend**: [http://localhost:5500](http://localhost:5500)

## 📦 Dependencies (`requirements.txt`)

```text
python=3.12.7
fastapi=0.135.1
uvicorn=0.38.0
sqlalchemy=2.0.48
python-jose[cryptography]=3.5.0
passlib[bcrypt]=1.7.4
```
