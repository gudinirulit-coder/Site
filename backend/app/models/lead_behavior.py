from __future__ import annotations

from typing import Any

from psycopg import Connection
from psycopg.types.json import Jsonb


class LeadBehaviorModel:
    """
    Лид-метрики и техническая информация с фронта (1:1 с заявкой).

    CREATE TABLE lead_behaviors (
        application_id  INTEGER PRIMARY KEY
            REFERENCES lead_applications(id) ON DELETE CASCADE,
        metrics         JSONB NOT NULL DEFAULT '{}',
        collected_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    """

    TABLE = "lead_behaviors"
    CREATE_SQL = """
    CREATE TABLE IF NOT EXISTS lead_behaviors (
        application_id  INTEGER PRIMARY KEY
            REFERENCES lead_applications(id) ON DELETE CASCADE,
        metrics         JSONB NOT NULL DEFAULT '{}',
        collected_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    """


class LeadBehaviorCRUD:
    @staticmethod
    def create(conn: Connection, data: dict[str, Any]) -> dict[str, Any]:
        payload = dict(data)
        if payload.get("metrics") is not None:
            payload["metrics"] = Jsonb(payload["metrics"])
        sql = f"""
            INSERT INTO {LeadBehaviorModel.TABLE} (
                application_id, metrics
            ) VALUES (
                %(application_id)s, %(metrics)s
            )
            RETURNING *
        """
        with conn.cursor() as cur:
            cur.execute(sql, payload)
            row = cur.fetchone()
        conn.commit()
        return dict(row)

    @staticmethod
    def get_by_application_id(
        conn: Connection, application_id: int
    ) -> dict[str, Any] | None:
        sql = f"SELECT * FROM {LeadBehaviorModel.TABLE} WHERE application_id = %s"
        with conn.cursor() as cur:
            cur.execute(sql, (application_id,))
            row = cur.fetchone()
        return dict(row) if row else None

    @staticmethod
    def list_all(
        conn: Connection, *, limit: int = 100, offset: int = 0
    ) -> list[dict[str, Any]]:
        sql = f"""
            SELECT * FROM {LeadBehaviorModel.TABLE}
            ORDER BY collected_at DESC
            LIMIT %s OFFSET %s
        """
        with conn.cursor() as cur:
            cur.execute(sql, (limit, offset))
            rows = cur.fetchall()
        return [dict(r) for r in rows]

    @staticmethod
    def update(
        conn: Connection, application_id: int, data: dict[str, Any]
    ) -> dict[str, Any] | None:
        fields = {k: v for k, v in data.items() if k == "metrics" and v is not None}
        if not fields:
            return LeadBehaviorCRUD.get_by_application_id(conn, application_id)

        fields["metrics"] = Jsonb(fields["metrics"])
        fields["application_id"] = application_id
        sql = f"""
            UPDATE {LeadBehaviorModel.TABLE}
            SET metrics = %(metrics)s
            WHERE application_id = %(application_id)s
            RETURNING *
        """
        with conn.cursor() as cur:
            cur.execute(sql, fields)
            row = cur.fetchone()
        conn.commit()
        return dict(row) if row else None

    @staticmethod
    def delete(conn: Connection, application_id: int) -> bool:
        sql = f"DELETE FROM {LeadBehaviorModel.TABLE} WHERE application_id = %s"
        with conn.cursor() as cur:
            cur.execute(sql, (application_id,))
            deleted = cur.rowcount > 0
        conn.commit()
        return deleted
