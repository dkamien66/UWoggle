from database import db
from datetime import datetime, timezone
import enum
from sqlalchemy import Enum

class Status(enum.Enum):
    PENDING = "PENDING"
    ACCEPTED = "ACCEPTED"
    REJECTED = "REJECTED"

class Friend_Game_Invite(db.Model):
    __tablename__ = "friend_game_invites"

    id = db.Column(db.Integer, autoincrement=True, primary_key=True)
    host_user_id = db.Column(db.Integer, db.ForeignKey("users.user_id", ondelete="CASCADE"), nullable=False)
    invitee_user_id = db.Column(db.Integer, db.ForeignKey("users.user_id", ondelete="CASCADE"), nullable=False)
    game_id = db.Column(db.Integer, nullable=False)
    join_code = db.Column(db.String(20), nullable=False)
    status = db.Column(
        Enum(Status),
        nullable=False,
        default=Status.PENDING
    )
    created_at = db.Column(db.Datetime, nullable=False, default=lambda:datetime.now(timezone.utc))