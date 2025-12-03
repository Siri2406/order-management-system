from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from dbOperations.database import get_db
from schema.dbSchema import Product
from model.model import ProductCreate, ProductResponse
from fastapi import HTTPException

router = APIRouter(prefix="/products")


@router.post("/addProducts", response_model=ProductResponse)
def create_product(product: ProductCreate, db: Session = Depends(get_db)):
  
    exist = db.query(Product).filter(Product.name == product.name).first()
    if exist:
        raise HTTPException(status_code=400, detail="Product with this name already exists")
    
    db_product = Product(
        name=product.name,
        price=product.price,
        stock=product.stock
    )
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product


@router.get("/getProducts", response_model=List[ProductResponse])
def get_products(db: Session = Depends(get_db)):
    products = db.query(Product).all()
    return products
