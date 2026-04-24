from .base import BaseAgent
from services.llm import call_llm
from services.memory import memory


class ReviewerAgent(BaseAgent):
    def __init__(self, name):
        super().__init__(name)

    def run(self, code):
        # Retrieve relevant past context
        past_context = memory.search(code)

        prompt = f"""
        You are a senior code reviewer.

        Previous context:
        {past_context}

        Review the following code for quality, security, and best practices:

        {code}

        Provide:
        1. Code quality score (1-10)
        2. Strengths
        3. Issues / Improvements
        4. Refactored version (if needed)
        """

        response = call_llm(prompt)
        memory.add(code + " " + response)
        return response


reviewer_agent = ReviewerAgent("reviewer")

