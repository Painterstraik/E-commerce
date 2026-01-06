from fastapi import APIRouter, HTTPException
from typing import List
from ..models import Product
from ..supabase_client import get_service_client

router = APIRouter(prefix="/products", tags=["products"])

fallback_products = [
    {
        "id": "local-1",
        "name": "AeroFlow GPU 770",
        "slug": "aeroflow-gpu-770",
        "description": "Solide Gaming GPU fuer 1440p.",
        "price": 469,
        "image_url": "",
        "category_id": "components",
        "stock": 12,
    }
]


@router.get("", response_model=List[Product])
def list_products():
    try:
        supabase = get_service_client()
        response = supabase.table("products").select("*").limit(200).execute()
        return response.data
    except Exception:
        return fallback_products


@router.get("/{slug}", response_model=Product)
def get_product(slug: str):
    try:
        supabase = get_service_client()
        response = (
            supabase.table("products").select("*").eq("slug", slug).single().execute()
        )
        return response.data
    except Exception:
        for item in fallback_products:
            if item["slug"] == slug:
                return item
        raise HTTPException(status_code=404, detail="Product not found")
