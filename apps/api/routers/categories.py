from fastapi import APIRouter
from typing import List
from ..supabase_client import get_service_client
from ..models import Product

router = APIRouter(prefix="/categories", tags=["categories"])


@router.get("", response_model=List[dict])
def list_categories():
    try:
        supabase = get_service_client()
        response = supabase.table("categories").select("id,name,slug,type").execute()
        return response.data or []
    except Exception:
        return [
            {"id": "components", "name": "PC Komponenten", "slug": "components", "type": "components"},
            {"id": "cleaning", "name": "Reinigung", "slug": "cleaning", "type": "cleaning"},
            {"id": "systems", "name": "PC Systeme", "slug": "systems", "type": "components"},
        ]
