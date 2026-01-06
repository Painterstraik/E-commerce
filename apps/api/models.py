from pydantic import BaseModel
from typing import List, Optional


class Product(BaseModel):
    id: str
    name: str
    slug: str
    description: str
    price: float
    image_url: Optional[str] = None
    category_id: str
    stock: Optional[int] = 0
    specs: Optional[dict[str, str]] = None


class OrderItem(BaseModel):
    product_id: str
    name: str
    price: float
    quantity: int


class OrderCreate(BaseModel):
    user_id: str
    status: str
    total: float
    items: List[OrderItem]


class Order(BaseModel):
    id: str
    user_id: str
    status: str
    total: float


class PriceOffer(BaseModel):
    id: str | None = None
    product_id: str
    shop_name: str
    shop_url: str
    price: float
    currency: str = "EUR"
    last_checked_at: str | None = None
