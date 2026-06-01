from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class LeadBehaviorBase(BaseModel):
    metrics: dict[str, Any] = Field(
        default_factory=dict,
        description="Лид-метрики и техническая информация с фронта",
    )


class LeadBehaviorNestedCreate(LeadBehaviorBase):
    pass


class LeadBehaviorCreate(LeadBehaviorBase):
    application_id: int


class LeadBehaviorUpdate(BaseModel):
    metrics: dict[str, Any] | None = None


class LeadBehaviorPublic(LeadBehaviorBase):
    application_id: int
    collected_at: datetime

    model_config = {"from_attributes": True}
