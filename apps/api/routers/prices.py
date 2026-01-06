from fastapi import APIRouter
from typing import List
from datetime import datetime, timedelta, timezone
from ..models import PriceOffer
from ..supabase_client import get_service_client

router = APIRouter(prefix="/prices", tags=["prices"])

CACHE_TTL_HOURS = 12


def _is_fresh(ts: str | None) -> bool:
    if not ts:
        return False
    try:
        checked = datetime.fromisoformat(ts.replace("Z", "+00:00"))
    except ValueError:
        return False
    return datetime.now(timezone.utc) - checked < timedelta(hours=CACHE_TTL_HOURS)


@router.get("/{slug}", response_model=List[PriceOffer])
def get_price_offers(slug: str):
    supabase = get_service_client()
    product_res = supabase.table("products").select("id").eq("slug", slug).single().execute()
    if not product_res.data:
        return []

    product_id = product_res.data["id"]
    offers_res = (
        supabase.table("price_offers")
        .select("*")
        .eq("product_id", product_id)
        .order("price", desc=False)
        .execute()
    )
    offers = offers_res.data or []
    if offers and all(_is_fresh(offer.get("last_checked_at")) for offer in offers):
        return offers

    # Placeholder for real provider integrations. Replace with API calls when keys are available.
    return offers
