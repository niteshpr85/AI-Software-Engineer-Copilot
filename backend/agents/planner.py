from .base import BaseAgent
from services.llm import call_llm
from services.memory import memory


class PlannerAgent(BaseAgent):
    def __init__(self, name):
        super().__init__(name)

    def run(self, user_input):
        # 🔍 Retrieve relevant past context
        past_context = memory.search(user_input)

        # 🧠 Build structured planning prompt
        prompt = f"""
        You are a senior software architect.

        Previous context:
        {past_context}

        Break the following task into clear, logical development steps.

        Task:
        {user_input}

        Output format:
        - Step 1: ...
        - Step 2: ...
        - Step 3: ...

        Ensure:
        - Steps are actionable
        - Covers backend, frontend, database if needed
        - Follows best practices
        """

        # 🤖 Call LLM
        response = call_llm(prompt)

        # 💾 Store in memory
        memory.add(user_input + " " + response)

        return response


# ✅ Create instance
planner_agent = PlannerAgent("planner")