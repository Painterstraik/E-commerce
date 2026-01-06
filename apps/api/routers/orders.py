from fastapi import APIRouter, HTTPException, Query, Header
from typing import List
from ..models import OrderCreate, Order
from ..supabase_client import get_user_client

router = APIRouter(prefix="/orders", tags=["orders"])


@router.get("", response_model=List[Order])
def list_orders(
    user_id: str = Query(...), authorization: str | None = Header(default=None)
):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing auth token")
    try:
        token = authorization.split(" ", 1)[1]
        supabase = get_user_client(token)
        response = (
            supabase.table("orders").select("*").eq("user_id", user_id).execute()
        )
        return response.data
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@router.post("", response_model=Order)
def create_order(payload: OrderCreate, authorization: str | None = Header(default=None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing auth token")
    try:
        token = authorization.split(" ", 1)[1]
        supabase = get_user_client(token)
        order_response = (
            supabase.table("orders")
            .insert(
                {
                    "user_id": payload.user_id,
                    "status": payload.status,
                    "total": payload.total,
                }
            )
            .execute()
        )
        if not order_response.data:
            raise RuntimeError("Order insert failed")
        order = order_response.data[0]

        items = [
            {
                "order_id": order["id"],
                "product_id": item.product_id,
                "name": item.name,
                "price": item.price,
                "quantity": item.quantity,
            }
            for item in payload.items
        ]
        if items:
            supabase.table("order_items").insert(items).execute()
        return order
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))
