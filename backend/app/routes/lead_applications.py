from fastapi import APIRouter, HTTPException, Query

from app.core.database import get_connection
from app.models.lead_application import LeadApplicationCRUD
from app.models.lead_behavior import LeadBehaviorCRUD
from app.schemas.lead_application import (
    LeadApplicationCreate,
    LeadApplicationPublic,
    LeadApplicationUpdate,
    LeadSubmissionCreate,
    LeadSubmissionPublic,
)
from app.schemas.lead_behavior import LeadBehaviorPublic

router = APIRouter(prefix="/applications", tags=["applications"])


def _sync_selected_services_from_metrics(
    application_data: dict, metrics: dict
) -> dict:
    """Дублирует выбранные услуги в заявку, если фронт передал их только в metrics."""
    if application_data.get("selected_services"):
        return application_data
    ids = metrics.get("selected_service_ids") or []
    titles = metrics.get("selected_service_titles") or []
    if not ids:
        return application_data
    application_data["selected_services"] = [
        {"id": int(sid), "title": str(titles[i]) if i < len(titles) else ""}
        for i, sid in enumerate(ids)
    ]
    return application_data


@router.post("/submit", response_model=LeadSubmissionPublic, status_code=201)
def submit_lead(payload: LeadSubmissionCreate) -> LeadSubmissionPublic:
    """Приём единого пакета от фронта: заявка + лид-метрики."""
    with get_connection() as conn:
        app_data = payload.application.model_dump()
        app_data = _sync_selected_services_from_metrics(
            app_data, payload.behavior.metrics
        )
        application = LeadApplicationCRUD.create(conn, app_data)
        behavior_data = payload.behavior.model_dump()
        behavior_data["application_id"] = application["id"]
        behavior = LeadBehaviorCRUD.create(conn, behavior_data)
    return LeadSubmissionPublic(
        application=LeadApplicationPublic(**application),
        behavior=LeadBehaviorPublic(**behavior),
    )


@router.post("", response_model=LeadApplicationPublic, status_code=201)
def create_application(body: LeadApplicationCreate) -> LeadApplicationPublic:
    with get_connection() as conn:
        row = LeadApplicationCRUD.create(conn, body.model_dump())
    return LeadApplicationPublic(**row)


@router.get("", response_model=list[LeadApplicationPublic])
def list_applications(
    limit: int = Query(100, ge=1, le=500),
    offset: int = Query(0, ge=0),
) -> list[LeadApplicationPublic]:
    with get_connection() as conn:
        rows = LeadApplicationCRUD.list_all(conn, limit=limit, offset=offset)
    return [LeadApplicationPublic(**r) for r in rows]


@router.get("/{application_id}", response_model=LeadApplicationPublic)
def get_application(application_id: int) -> LeadApplicationPublic:
    with get_connection() as conn:
        row = LeadApplicationCRUD.get_by_id(conn, application_id)
    if not row:
        raise HTTPException(status_code=404, detail="Application not found")
    return LeadApplicationPublic(**row)


@router.patch("/{application_id}", response_model=LeadApplicationPublic)
def update_application(
    application_id: int, body: LeadApplicationUpdate
) -> LeadApplicationPublic:
    with get_connection() as conn:
        row = LeadApplicationCRUD.update(
            conn, application_id, body.model_dump(exclude_unset=True)
        )
    if not row:
        raise HTTPException(status_code=404, detail="Application not found")
    return LeadApplicationPublic(**row)


@router.delete("/{application_id}", status_code=204)
def delete_application(application_id: int) -> None:
    with get_connection() as conn:
        deleted = LeadApplicationCRUD.delete(conn, application_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Application not found")
