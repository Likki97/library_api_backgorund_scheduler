from datetime import datetime, timedelta
from passlib.context import CryptContext
from jose import jwt

SECRET_KEY = "78626db609b75b8fe05bf9c85609c72d0dc83ae94bae9118faaa4a412b0b890a"
ALGORITHM = "HS256"
TOKEN_EXPIRE_MINUTES = 60


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password):
    
    return pwd_context.hash(password)


def verify_password(plain_password, hashed_password):
    # checks login password against the saved hash
    return pwd_context.verify(plain_password, hashed_password)


def create_access_token(data):
    
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=TOKEN_EXPIRE_MINUTES)
    to_encode["exp"] = expire
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def decode_access_token(token):
    
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.JWTError:
        return None    