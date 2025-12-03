from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from dbOperations.database import get_db
from schema.dbSchema import Product, Order
from model.model import OrderCreate, OrderResponse
from typing import List, Optional
from datetime import datetime,time

router = APIRouter()

@router.get("/all", response_model=List[OrderResponse])
def list_all_orders(db: Session = Depends(get_db)):
    
    # orders = db.query(Order).all()
    
    # return orders
    
    orders = db.query(Order).all()
    
    result = []
    for order in orders:
        result.append(OrderResponse(
            order_id=order.order_id,
            product_id=order.product_id,
            name=order.product.name, 
            quantity=order.quantity,
            status=order.status,
            created_at=order.created_at
        ))
    return result

@router.post("/orders/", response_model=OrderResponse)
def create_order(order: OrderCreate, db: Session = Depends(get_db)):
    
    product = db.query(Product).filter(Product.name == order.name).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

   
    if product.stock < order.quantity:
        raise HTTPException(status_code=400, detail="Not enough stock")

   
    new_order = Order(
        product_id=product.product_id,
        name=product.name,
        quantity=order.quantity,
        status="shipped" 
    )
    db.add(new_order)

  
    product.stock -= order.quantity

    db.commit()
    db.refresh(new_order)
    return new_order


@router.get("/orders/", response_model=List[OrderResponse])
def list_orders(
    db: Session = Depends(get_db),
    status: Optional[str] = Query(None),
    date: Optional[datetime] = Query(None),

):
    query = db.query(Order)

    if status:
        query = query.filter(Order.status == status)

    if date:
        start_of_day = datetime.combine(date.date(), time.min)
        end_of_day = datetime.combine(date.date(), time.max)

        query = query.filter(
            Order.created_at >= start_of_day,
            Order.created_at <= end_of_day
        )

    

    return query.all()

@router.put("/orders/cancel/{order_id}", response_model=OrderResponse)
def cancel_order(order_id: str, db: Session = Depends(get_db)):
    order = db.query(Order).filter(Order.order_id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if order.status == "cancelled":
        raise HTTPException(status_code=400, detail="Order already cancelled")

  
    product = db.query(Product).filter(Product.product_id == order.product_id).first()
    product.stock += order.quantity

    order.status = "cancelled"
    db.commit()
    db.refresh(order)
    return order
