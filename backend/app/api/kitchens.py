"""
Kitchen management endpoints
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.db.base import get_db
from app.models.user import User, UserRole
from app.models.kitchen import Kitchen, VerifiedKitchenDetails, KitchenInventory, KitchenStatus
from app.schemas.kitchen import (
    KitchenCreate,
    KitchenResponse,
    KitchenPublic,
    CapacityUpdate,
    InventoryCreate,
    InventoryResponse
)
from app.core.security import get_current_user, require_role

router = APIRouter(prefix="/api/kitchens", tags=["kitchens"])


@router.post("", response_model=KitchenResponse, status_code=status.HTTP_201_CREATED)
def create_kitchen(
    kitchen_data: KitchenCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.COORDINATOR))
):
    """
    Create a new kitchen with verification
    
    Requires: coordinator role
    Privacy: Actual address stored separately in verified_kitchen_details
    """
    # Create public kitchen record
    new_kitchen = Kitchen(
        neutral_name=kitchen_data.neutral_name,
        approximate_location=kitchen_data.approximate_location,
        max_capacity=kitchen_data.max_capacity,
        current_capacity=0,
        status=KitchenStatus.ACTIVE
    )
    
    db.add(new_kitchen)
    db.flush()  # Get kitchen ID without committing
    
    # Create verified details (internal only)
    verified_details = VerifiedKitchenDetails(
        kitchen_id=new_kitchen.id,
        actual_address=kitchen_data.actual_address,
        coordinator_id=kitchen_data.coordinator_id,
        verified_by=current_user.id
    )
    
    db.add(verified_details)
    db.commit()
    db.refresh(new_kitchen)
    
    return new_kitchen


@router.get("/public", response_model=List[KitchenPublic])
def list_public_kitchens(db: Session = Depends(get_db)):
    """
    List all kitchens with PUBLIC data only
    
    Privacy: Returns ONLY neutral names and approximate locations
    No actual addresses, no coordinator info
    """
    kitchens = db.query(Kitchen).filter(Kitchen.status != KitchenStatus.EMERGENCY_SHUTDOWN).all()
    return kitchens


@router.get("/{kitchen_id}", response_model=KitchenResponse)
def get_kitchen(
    kitchen_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get kitchen details
    
    Returns public info for all users
    Coordinators can access their own kitchen's verified details via separate endpoint
    """
    kitchen = db.query(Kitchen).filter(Kitchen.id == kitchen_id).first()
    
    if not kitchen:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Kitchen not found"
        )
    
    return kitchen


@router.patch("/{kitchen_id}/capacity", response_model=KitchenResponse)
def update_capacity(
    kitchen_id: UUID,
    capacity_data: CapacityUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.KITCHEN_LEAD, UserRole.COORDINATOR))
):
    """
    Update kitchen capacity
    
    Requires: kitchen_lead or coordinator role
    """
    kitchen = db.query(Kitchen).filter(Kitchen.id == kitchen_id).first()
    
    if not kitchen:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Kitchen not found"
        )
    
    # Verify kitchen lead owns this kitchen (main coordinator can access all)
    if current_user.role == UserRole.KITCHEN_LEAD:
        verified = db.query(VerifiedKitchenDetails).filter(
            VerifiedKitchenDetails.kitchen_id == kitchen_id,
            VerifiedKitchenDetails.coordinator_id == current_user.id
        ).first()
        
        if not verified:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to update this kitchen"
            )
    
    # Update capacity
    kitchen.current_capacity = capacity_data.current_capacity
    db.commit()
    db.refresh(kitchen)
    
    return kitchen


@router.post("/{kitchen_id}/inventory", response_model=InventoryResponse, status_code=status.HTTP_201_CREATED)
def log_inventory(
    kitchen_id: UUID,
    inventory_data: InventoryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.KITCHEN_LEAD, UserRole.COORDINATOR))
):
    """
    Log ingredients in kitchen inventory
    
    Requires: kitchen_lead or coordinator role
    """
    kitchen = db.query(Kitchen).filter(Kitchen.id == kitchen_id).first()
    
    if not kitchen:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Kitchen not found"
        )
    
    # Verify kitchen lead owns this kitchen (main coordinator can access all)
    if current_user.role == UserRole.KITCHEN_LEAD:
        verified = db.query(VerifiedKitchenDetails).filter(
            VerifiedKitchenDetails.kitchen_id == kitchen_id,
            VerifiedKitchenDetails.coordinator_id == current_user.id
        ).first()
        
        if not verified:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to update this kitchen"
            )
    
    # Create inventory record
    inventory = KitchenInventory(
        kitchen_id=kitchen_id,
        ingredient_name=inventory_data.ingredient_name,
        quantity=inventory_data.quantity,
        unit=inventory_data.unit,
        expiry_date=inventory_data.expiry_date,
        cultural_context=inventory_data.cultural_context
    )
    
    db.add(inventory)
    db.commit()
    db.refresh(inventory)
    
    return inventory


@router.get("/{kitchen_id}/inventory", response_model=List[InventoryResponse])
def get_inventory(
    kitchen_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get kitchen inventory
    
    Available to all authenticated users for meal planning
    """
    kitchen = db.query(Kitchen).filter(Kitchen.id == kitchen_id).first()
    
    if not kitchen:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Kitchen not found"
        )
    
    inventory = db.query(KitchenInventory).filter(
        KitchenInventory.kitchen_id == kitchen_id
    ).order_by(KitchenInventory.logged_at.desc()).all()
    
    return inventory


@router.post("/{kitchen_id}/shutdown", response_model=KitchenResponse)
def emergency_shutdown(
    kitchen_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(UserRole.KITCHEN_LEAD, UserRole.COORDINATOR))
):
    """
    Emergency shutdown of kitchen
    
    Requires: kitchen_lead or coordinator role
    Immediately marks kitchen as emergency_shutdown
    """
    kitchen = db.query(Kitchen).filter(Kitchen.id == kitchen_id).first()
    
    if not kitchen:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Kitchen not found"
        )
    
    # Verify kitchen lead owns this kitchen (main coordinator can access all)
    if current_user.role == UserRole.KITCHEN_LEAD:
        verified = db.query(VerifiedKitchenDetails).filter(
            VerifiedKitchenDetails.kitchen_id == kitchen_id,
            VerifiedKitchenDetails.coordinator_id == current_user.id
        ).first()
        
        if not verified:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to shutdown this kitchen"
            )
    
    # Emergency shutdown
    kitchen.status = KitchenStatus.EMERGENCY_SHUTDOWN
    kitchen.current_capacity = 0
    db.commit()
    db.refresh(kitchen)
    
    return kitchen
