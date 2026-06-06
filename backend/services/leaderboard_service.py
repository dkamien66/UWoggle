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