from sqlalchemy import Column, Integer, String
from database import Base


class UserDB(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    username = Column(String, unique=True, nullable=False)
    hashed_password = Column(String, nullable=False)


class Book(Base):
    __tablename__ = "books"

    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    author = Column(String, nullable=False)
    isbn = Column(String, unique=True, nullable=False)
    published_year = Column(Integer, nullable=False)
    total_copies = Column(Integer, default=1)
    available_copies = Column(Integer, default=1)


class PendingUpload(Base):
    __tablename__ = "pending_uploads"

    id = Column(Integer, primary_key=True)
    title = Column(String)
    author = Column(String)
    isbn = Column(String)
    published_year = Column(Integer)
    total_copies = Column(Integer)
    status = Column(String, default="pending")
    error_message = Column(String, nullable=True)