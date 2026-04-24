from .base import BaseAgent
from services.llm import call_llm
from services.memory import memory


class CoderAgent(BaseAgent):
    def __init__(self, name):
        super().__init__(name)

    def run(self, plan):
        # 🔍 Retrieve relevant past context
        past_context = memory.search(plan)

        # 🧠 Build prompt with memory
        prompt = f"""
        You are a senior software engineer.

        Previous context:
        {past_context}

        Based on the following plan, generate complete code:

        {plan}

        Requirements:
        - Provide folder structure
        - Write clean, production-ready code
        - Use best practices
        - Add comments where needed
        """

        # 🤖 Call LLM
        response = call_llm(prompt)

        # 💾 Store in memory
        memory.add(plan + " " + response)

        return response


# ✅ Create instance
coder_agent = CoderAgent("coder")