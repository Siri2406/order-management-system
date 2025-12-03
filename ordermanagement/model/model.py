from pydantic import BaseModel
from datetime import datetime


class ProductCreate(BaseModel):
    name: str
    price: int
    stock: int

class ProductResponse(BaseModel):
    product_id: str 
    name: str
    price: int
    stock: int

    class Config:
        from_attributes = True 

class OrderCreate(BaseModel):
    name: str  
    quantity: int

class OrderResponse(BaseModel):
    product_id: str
    name: str
    order_id: str
    quantity: int
    status: str
    # order_update:str
    created_at: datetime

    class Config:
        from_attributes = True
