from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from .. import schemas, crud, auth
from ..db import get_db

router = APIRouter()

@router.post("/", response_model=schemas.Todo)
def create_todo_for_user(
    todo: schemas.TodoCreate,
    current_user: schemas.User = Depends(auth.get_current_active_user),
    db: Session = Depends(get_db)
):
    return crud.create_user_todo(db=db, todo=todo, user_id=current_user.id)

@router.get("/", response_model=List[schemas.Todo])
def read_todos(
    current_user: schemas.User = Depends(auth.get_current_active_user),
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    todos = crud.get_user_todos(db, user_id=current_user.id, skip=skip, limit=limit)
    return todos

@router.get("/{todo_id}", response_model=schemas.Todo)
def read_todo(
    todo_id: int,
    current_user: schemas.User = Depends(auth.get_current_active_user),
    db: Session = Depends(get_db)
):
    db_todo = crud.get_todo(db, todo_id=todo_id)
    if db_todo is None or db_todo.owner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Todo not found")
    return db_todo

@router.put("/{todo_id}", response_model=schemas.Todo)
def update_todo_item(
    todo_id: int,
    todo: schemas.TodoCreate,
    current_user: schemas.User = Depends(auth.get_current_active_user),
    db: Session = Depends(get_db)
):
    db_todo = crud.get_todo(db, todo_id=todo_id)
    if db_todo is None or db_todo.owner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Todo not found")
    return crud.update_todo(db, todo_id=todo_id, todo_update=todo)

@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo_item(
    todo_id: int,
    current_user: schemas.User = Depends(auth.get_current_active_user),
    db: Session = Depends(get_db)
):
    db_todo = crud.get_todo(db, todo_id=todo_id)
    if db_todo is None or db_todo.owner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Todo not found")
    crud.delete_todo(db, todo_id=todo_id)
    return {"ok": True}
