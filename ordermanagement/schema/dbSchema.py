from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from dbOperations.database import Base
import uuid
from datetime import datetime

def generate_uuid():
    return str(uuid.uuid4())

class Product(Base):
    __tablename__ = "products"
    product_id = Column(String(36), primary_key=True, default=generate_uuid, index=True)
    name = Column(String(50), unique=True, nullable=False)
    price = Column(Integer, nullable=False)
    stock = Column(Integer, nullable=False)

    orders = relationship("Order", back_populates="product")


class Order(Base):
    __tablename__ = "orders"
    
    product_id = Column(String(36), ForeignKey("products.product_id"))
    order_id = Column(String(36), primary_key=True, default=generate_uuid, index=True)
    name=Column(String(50),nullable=False)
    quantity = Column(Integer, nullable=False)
    status = Column(String(20), default="pending") 
    
    created_at = Column(DateTime, default=datetime.utcnow)

    product = relationship("Product", back_populates="orders")
