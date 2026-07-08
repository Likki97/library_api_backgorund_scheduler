from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from database import get_db
from models import UserDB
from auth import decode_access_token


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="users/login")


def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):

    credentials_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
    )

    payload = decode_access_token(token)
    if payload is None:
        
        raise credentials_error

    username = payload.get("sub")
    if username is None:
        raise credentials_error

    user = db.query(UserDB).filter(UserDB.username == username).first()
    if user is None:
       
        raise credentials_error

    return user 