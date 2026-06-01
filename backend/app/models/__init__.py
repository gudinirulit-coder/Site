from app.models.admin_config import AdminConfigCRUD, AdminConfigModel
from app.models.lead_application import LeadApplicationCRUD, LeadApplicationModel
from app.models.lead_behavior import LeadBehaviorCRUD, LeadBehaviorModel

__all__ = [
    "LeadApplicationModel",
    "LeadApplicationCRUD",
    "LeadBehaviorModel",
    "LeadBehaviorCRUD",
    "AdminConfigModel",
    "AdminConfigCRUD",
]
