"""
Leaderboard routes: /api/leaderboard/*
"""

from flask import Blueprint, jsonify
from database import get_db_connection
from services.leaderboard_service import (
    list_users_by_high_score,
    list_users_by_games_played
)

leaderboard_bp = Blueprint("leaderboard", __name__, url_prefix="/api/leaderboard")

@leaderboard_bp.get("/by_high_score")
def get_leaderboard_by_high_score():
    """Return a list of all users and their high scores, sorted by high score descending."""
    # make a SQL query of users and their high scores from the users table, sort descending
    # SELECT user, highscore FROM user table DESCENDING
    conn = get_db_connection()
    try:
        leaderboard_result = list_users_by_high_score(conn)
        return jsonify(leaderboard_result), 200
    finally:
        conn.close()

@leaderboard_bp.get("/by_games_played")
def get_leaderboard_by_games_played():
    """Return a list of all users and the number of games they have played, sorted by number of games descending."""
    conn = get_db_connection()
    try:
        leaderboard_result = list_users_by_games_played(conn)
        return jsonify(leaderboard_result), 200
    finally:
        conn.close()