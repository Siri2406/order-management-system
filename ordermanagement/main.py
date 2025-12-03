from fastapi import FastAPI, Depends
from dbOperations.database import Base
from dbOperations.database import  engine, get_db
from schema.dbSchema import Product, Order
from routers.product_router import router as product_router
from routers.order_router import router as order_router
from fastapi.middleware.cors import CORSMiddleware

app=FastAPI()

@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)
app.include_router(product_router)
app.include_router(order_router)