import asyncio
from fastapi import APIRouter
from agents.reviewer import reviewer_agent

router = APIRouter()

@router.post("/review")
async def review_code(code: str):
    result = await asyncio.to_thread(reviewer_agent.run, code)
    return {"result": result}

