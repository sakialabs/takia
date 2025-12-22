"""
User and authentication models
"""

import enum
import uuid
from datetime import datetime
from sqlalchemy import Column, String, Boolean, DateTime, Enum, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from app.db.base import Base


class UserRole(str, enum.Enum):
    """User roles in the system"""
    COORDINATOR = "coordinator"
    KITCHEN_LEAD = "kitchen_lead"
    VOLUNTEER = "volunteer"
    DONOR = "donor"


class User(Base):
    """
    Core user model for all roles
    
    Privacy: Email is stored but never exposed in public APIs
    """
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    role = Column(Enum(UserRole), nullable=False, index=True)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    last_active = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    contact_info = relationship("ContactInfo", back_populates="user", uselist=False)
    
    def __repr__(self):
        return f"<User {self.email} ({self.role})>"


class ContactInfo(Base):
    """
    Contact information separated for privacy
    """
    __tablename__ = "contact_info"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    phone = Column(String(50))
    email = Column(String(255))
    preferred_method = Column(
        Enum("phone", "email", "sms", name="contact_method"),
        default="email"
    )
    
    # Relationships
    user = relationship("User", back_populates="contact_info")
    
    def __repr__(self):
        return f"<ContactInfo for user {self.user_id}>"
