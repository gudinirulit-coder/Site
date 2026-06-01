from fastapi import APIRouter, HTTPException, Query

from app.core.database import get_connection
from app.models.admin_config import AdminConfigCRUD
from app.schemas.admin_config import (
    AdminConfigCreate,
    AdminConfigPublic,
    AdminConfigUpdate,
)

router = APIRouter(prefix="/admin", tags=["admin"])


@router.post("", response_model=AdminConfigPublic, status_code=201)
def create_admin_item(body: AdminConfigCreate) -> AdminConfigPublic:
    with get_connection() as conn:
        row = AdminConfigCRUD.create(conn, body.model_dump())
    return AdminConfigPublic(**row)


@router.get("", response_model=list[AdminConfigPublic])
def list_admin_items(
    active_only: bool = Query(False, description="Только услуги для сайта"),
    limit: int = Query(200, ge=1, le=500),
    offset: int = Query(0, ge=0),
) -> list[AdminConfigPublic]:
    with get_connection() as conn:
        rows = AdminConfigCRUD.list_all(
            conn,
            active_only=active_only,
            limit=limit,
            offset=offset,
        )
    return [AdminConfigPublic(**r) for r in rows]


@router.get("/{item_id}", response_model=AdminConfigPublic)
def get_admin_item(item_id: int) -> AdminConfigPublic:
    with get_connection() as conn:
        row = AdminConfigCRUD.get_by_id(conn, item_id)
    if not row:
        raise HTTPException(status_code=404, detail="Service not found")
    return AdminConfigPublic(**row)


@router.patch("/{item_id}", response_model=AdminConfigPublic)
def update_admin_item(item_id: int, body: AdminConfigUpdate) -> AdminConfigPublic:
    with get_connection() as conn:
        row = AdminConfigCRUD.update(
            conn, item_id, body.model_dump(exclude_unset=True)
        )
    if not row:
        raise HTTPException(status_code=404, detail="Service not found")
    return AdminConfigPublic(**row)


@router.delete("/{item_id}", status_code=204)
def delete_admin_item(item_id: int) -> None:
    with get_connection() as conn:
        deleted = AdminConfigCRUD.delete(conn, item_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Service not found")
