from __future__ import annotations

from typing import Any

from psycopg import Connection


class AdminConfigModel:
    """
    Услуги для отображения на сайте.

    CREATE TABLE admin_config (
        id          SERIAL PRIMARY KEY,
        title       VARCHAR(255) NOT NULL,
        price       VARCHAR(120) NOT NULL,
        is_active   BOOLEAN NOT NULL DEFAULT TRUE,
        sort_order  INTEGER NOT NULL DEFAULT 0,
        updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    """

    TABLE = "admin_config"
    CREATE_SQL = """
    CREATE TABLE IF NOT EXISTS admin_config (
        id          SERIAL PRIMARY KEY,
        title       VARCHAR(255) NOT NULL,
        price       VARCHAR(120) NOT NULL,
        is_active   BOOLEAN NOT NULL DEFAULT TRUE,
        sort_order  INTEGER NOT NULL DEFAULT 0,
        updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    """


class AdminConfigCRUD:
    @staticmethod
    def create(conn: Connection, data: dict[str, Any]) -> dict[str, Any]:
        sql = f"""
            INSERT INTO {AdminConfigModel.TABLE} (
                title, price, is_active, sort_order
            ) VALUES (
                %(title)s, %(price)s, %(is_active)s, %(sort_order)s
            )
            RETURNING *
        """
        with conn.cursor() as cur:
            cur.execute(sql, data)
            row = cur.fetchone()
        conn.commit()
        return dict(row)

    @staticmethod
    def get_by_id(conn: Connection, item_id: int) -> dict[str, Any] | None:
        sql = f"SELECT * FROM {AdminConfigModel.TABLE} WHERE id = %s"
        with conn.cursor() as cur:
            cur.execute(sql, (item_id,))
            row = cur.fetchone()
        return dict(row) if row else None

    @staticmethod
    def list_all(
        conn: Connection,
        *,
        active_only: bool = False,
        limit: int = 200,
        offset: int = 0,
    ) -> list[dict[str, Any]]:
        where = "WHERE is_active = TRUE" if active_only else ""
        sql = f"""
            SELECT * FROM {AdminConfigModel.TABLE}
            {where}
            ORDER BY sort_order ASC, id ASC
            LIMIT %s OFFSET %s
        """
        with conn.cursor() as cur:
            cur.execute(sql, (limit, offset))
            rows = cur.fetchall()
        return [dict(r) for r in rows]

    @staticmethod
    def update(conn: Connection, item_id: int, data: dict[str, Any]) -> dict[str, Any] | None:
        allowed = {"title", "price", "is_active", "sort_order"}
        fields = {k: v for k, v in data.items() if k in allowed and v is not None}
        if not fields:
            return AdminConfigCRUD.get_by_id(conn, item_id)

        fields["id"] = item_id
        set_clause = ", ".join(
            f"{key} = %({key})s" for key in fields if key != "id"
        )
        sql = f"""
            UPDATE {AdminConfigModel.TABLE}
            SET {set_clause}, updated_at = NOW()
            WHERE id = %(id)s
            RETURNING *
        """
        with conn.cursor() as cur:
            cur.execute(sql, fields)
            row = cur.fetchone()
        conn.commit()
        return dict(row) if row else None

    @staticmethod
    def delete(conn: Connection, item_id: int) -> bool:
        sql = f"DELETE FROM {AdminConfigModel.TABLE} WHERE id = %s"
        with conn.cursor() as cur:
            cur.execute(sql, (item_id,))
            deleted = cur.rowcount > 0
        conn.commit()
        return deleted
