import asyncio
from fastapi import APIRouter
from agents.planner import planner_agent
from agents.coder import coder_agent
from agents.explainer import explainer_agent
from agents.executor import executor_agent

router = APIRouter()

@router.post("/generate")
async def generate(prompt: str):
    # Step 1: Planner (sequential)
    plan = await asyncio.to_thread(planner_agent.run, prompt)

    # Step 2: Coder (sequential)
    code = await asyncio.to_thread(coder_agent.run, plan)

    # Step 3: Explainer + Executor (parallel, independent)
    explanation_task = asyncio.to_thread(explainer_agent.run, code)
    output_task = asyncio.to_thread(executor_agent.run, code)
    explanation, output = await asyncio.gather(explanation_task, output_task)

    return {
        "plan": plan,
        "code": code,
        "explanation": explanation,
        "output": output
    }

