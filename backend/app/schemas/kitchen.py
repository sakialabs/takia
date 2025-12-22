"""
Kitchen schemas for request/response validation
"""

from pydantic import BaseModel
from uuid import UUID
from datetime import datetime, date
from decimal import Decimal
from typing import Optional
from app.models.kitchen import KitchenStatus


class KitchenBase(BaseModel):
    """Base kitchen schema"""
    neutral_name: str
    approximate_location: str
    max_capacity: int


class KitchenCreate(KitchenBase):
    """Schema for creating a kitchen (includes verified details)"""
    actual_address: str
    coordinator_id: UUID


class KitchenPublic(KitchenBase):
    """
    Public kitchen schema - ONLY anonymous information
    
    Privacy: Never includes actual address or coordinator info
    """
    id: UUID
    status: KitchenStatus
    current_capacity: int
    
    class Config:
        from_attributes = True


class KitchenResponse(KitchenPublic):
    """Full kitchen response for coordinators"""
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class CapacityUpdate(BaseModel):
    """Schema for updating kitchen capacity"""
    current_capacity: int


class InventoryCreate(BaseModel):
    """Schema for logging ingredients"""
    ingredient_name: str
    quantity: Decimal
    unit: str
    expiry_date: Optional[date] = None
    cultural_context: Optional[str] = None


class InventoryResponse(InventoryCreate):
    """Schema for inventory response"""
    id: UUID
    kitchen_id: UUID
    logged_at: datetime
    
    class Config:
        from_attributes = True
