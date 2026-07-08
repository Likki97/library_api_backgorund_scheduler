from apscheduler.schedulers.background import BackgroundScheduler
from database import SessionLocal
from models import PendingUpload, Book


def process_pending_uploads():
    db = SessionLocal()
    try:
        pending_rows = (
            db.query(PendingUpload)
            .filter(PendingUpload.status == "pending")
            .order_by(PendingUpload.id)
            .limit(100)
            .all()
        )

        for row in pending_rows:
            existing = db.query(Book).filter(Book.isbn == row.isbn).first()
            if existing:
                row.status = "failed"
                row.error_message = "A book with this ISBN already exists"
                continue

            new_book = Book(
                title=row.title,
                author=row.author,
                isbn=row.isbn,
                published_year=row.published_year,
                total_copies=row.total_copies,
                available_copies=row.total_copies,
            )
            db.add(new_book)
            row.status = "processed"

        db.commit()
    finally:
        db.close()


def start_scheduler():
    scheduler = BackgroundScheduler()
    scheduler.add_job(process_pending_uploads, "interval", minutes=10, id="process_uploads")
    scheduler.start()
    return scheduler