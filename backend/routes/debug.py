import asyncio
from fastapi import APIRouter
from agents.debugger import debugger_agent

router = APIRouter()

@router.post("/debug")
async def debug_code(input_text: str):
    result = await asyncio.to_thread(debugger_agent.run, input_text)
    return {"result": result}

