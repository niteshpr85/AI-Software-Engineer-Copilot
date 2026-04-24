from .base import BaseAgent
from services.llm import call_llm
from services.memory import memory


class ExplainerAgent(BaseAgent):
    def __init__(self, name):
        super().__init__(name)

    def run(self, code):
        past_context = memory.search(code)

        prompt = f"""
        You are a senior software engineer and technical writer.

        Previous context:
        {past_context}

        Explain the following code in a clear, structured way:

        {code}

        Provide:
        1. Overview — what does this code do?
        2. Key Components — main functions, classes, or modules
        3. How It Works — step-by-step logic flow
        4. Usage — how would a developer run or integrate this?

        Keep explanations concise but thorough. Use bullet points where helpful.
        """

        response = call_llm(prompt)
        memory.add(code + " " + response)
        return response


explainer_agent = ExplainerAgent("explainer")

