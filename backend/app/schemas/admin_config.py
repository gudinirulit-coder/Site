from datetime import datetime

from pydantic import BaseModel, Field


class AdminConfigBase(BaseModel):
    title: str = Field(..., max_length=255, description="Название услуги")
    price: str = Field(..., max_length=120, description="Стоимость услуги")
    is_active: bool = Field(True, description="Показывать на сайте")
    sort_order: int = Field(0, description="Порядок на странице")


class AdminConfigCreate(AdminConfigBase):
    pass


class AdminConfigUpdate(BaseModel):
    title: str | None = Field(None, max_length=255)
    price: str | None = Field(None, max_length=120)
    is_active: bool | None = None
    sort_order: int | None = None


class AdminConfigPublic(AdminConfigBase):
    id: int
    updated_at: datetime

    model_config = {"from_attributes": True}
