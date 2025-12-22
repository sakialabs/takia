"""
Kitchen models with public/verified separation
"""

import enum
import uuid
from datetime import datetime
from sqlalchemy import Column, String, Integer, DateTime, Enum, ForeignKey, Text, DECIMAL, Date
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
from app.db.base import Base


class KitchenStatus(str, enum.Enum):
    """Kitchen operational status"""
    ACTIVE = "active"
    OFFLINE = "offline"
    EMERGENCY_SHUTDOWN = "emergency_shutdown"


class VerificationStatus(str, enum.Enum):
    """Kitchen verification status"""
    PENDING = "pending"
    VERIFIED = "verified"
    SUSPENDED = "suspended"


class Kitchen(Base):
    """
    Public kitchen information (anonymous)
    
    Privacy: Only neutral names and approximate locations
    """
    __tablename__ = "kitchens"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    neutral_name = Column(String(255), nullable=False)  # "Kitchen A", not real name
    approximate_location = Column(String(255), nullable=False)  # "North District"
    status = Column(Enum(KitchenStatus), default=KitchenStatus.ACTIVE, nullable=False, index=True)
    current_capacity = Column(Integer, default=0, nullable=False)
    max_capacity = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    verified_details = relationship("VerifiedKitchenDetails", back_populates="kitchen", uselist=False)
    inventory = relationship("KitchenInventory", back_populates="kitchen")
    
    def __repr__(self):
        return f"<Kitchen {self.neutral_name} ({self.status})>"


class VerifiedKitchenDetails(Base):
    """
    Internal-only verified kitchen information
    
    Privacy: Never exposed in public APIs
    Audit: Track who accesses this data
    """
    __tablename__ = "verified_kitchen_details"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    kitchen_id = Column(UUID(as_uuid=True), ForeignKey("kitchens.id"), nullable=False, unique=True)
    actual_address = Column(Text, nullable=False)  # Real address, encrypted at rest
    coordinator_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False, index=True)
    verification_status = Column(Enum(VerificationStatus), default=VerificationStatus.PENDING)
    emergency_contacts = Column(JSONB)  # Encrypted contact information
    verified_at = Column(DateTime)
    verified_by = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    
    # Relationships
    kitchen = relationship("Kitchen", back_populates="verified_details")
    
    def __repr__(self):
        return f"<VerifiedKitchenDetails for kitchen {self.kitchen_id}>"


class KitchenInventory(Base):
    """
    Current ingredients available in kitchen
    """
    __tablename__ = "kitchen_inventory"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    kitchen_id = Column(UUID(as_uuid=True), ForeignKey("kitchens.id"), nullable=False, index=True)
    ingredient_name = Column(String(255), nullable=False)
    quantity = Column(DECIMAL, nullable=False)
    unit = Column(String(50), nullable=False)
    expiry_date = Column(Date)
    cultural_context = Column(String(100))  # 'halal', 'kosher', 'vegan', etc.
    logged_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    # Relationships
    kitchen = relationship("Kitchen", back_populates="inventory")
    
    def __repr__(self):
        return f"<KitchenInventory {self.ingredient_name} ({self.quantity} {self.unit})>"
