def list_users_by_high_score(conn) -> List[Tuple[str, int]]:
    sql_query = """
                SELECT user_id, username, high_score
                FROM users
                ORDER BY high_score DESC
                """
    with conn.cursor() as cur:
        cur.execute(sql_query)
        result = cur.fetchall()
    return result

def list_users_by_games_played(conn) -> List[Tuple[str, int]]:
    sql_query = """
                SELECT user_id, username, number_of_games_played
                FROM users
                ORDER BY number_of_games_played DESC
                """
    with conn.cursor() as cur:
        cur.execute(sql_query)
        result = cur.fetchall()
    return result