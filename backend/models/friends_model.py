from database import db
import enum
from sqlalchemy import Enum
from datetime import datetime, timezone

class Status(enum.Enum):
    PENDING = "PENDING"
    ACCEPTED = "ACCEPTED"

class Friend(db.Model):
    __tablename__ = "friends"

    id = db.Column(db.Integer, autoincrement=True, primary_key=True)
    requester_id = db.Column(db.Integer, db.ForeignKey("users.user_id", ondelete="CASCADE"), nullable=False)
    addressee_id = db.Column(db.Integer, db.ForeignKey("users.user_id", ondelete="CASCADE"), nullable=False)
    status = db.Column(
        Enum(Status),
        nullable=False,
        default=Status.PENDING
    )
    created_at = db.Column(db.Datetime, nullable=False, default=lambda:datetime.now(timezone.utc))
    responded_at = db.Column(db.Datetime, nullable=True)