from pydantic import BaseModel, Field


class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=30)
    password: str = Field(min_length=6)


class UserOut(BaseModel):
    id: int
    username: str

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class BookCreate(BaseModel):
    title: str
    author: str
    isbn: str = Field(min_length=10, max_length=13)
    published_year: int = Field(ge=1450, le=2026)
    total_copies: int = Field(default=1, ge=1)


class BookUpdate(BaseModel):
    title: str | None = None
    author: str | None = None
    published_year: int | None = None
    total_copies: int | None = None


class BookOut(BaseModel):
    id: int
    title: str
    author: str
    isbn: str
    published_year: int
    total_copies: int
    available_copies: int

    class Config:
        from_attributes = True