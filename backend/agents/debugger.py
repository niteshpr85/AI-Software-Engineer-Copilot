from .base import BaseAgent
from services.llm import call_llm
from services.memory import memory


class DebuggerAgent(BaseAgent):
    def __init__(self, name):
        super().__init__(name)

    def run(self, input_text):
        # Retrieve relevant past context
        past_context = memory.search(input_text)

        prompt = f"""
        You are an expert debugging assistant.

        Previous context:
        {past_context}

        Analyze the following code or error:

        {input_text}

        Provide:
        1. What is the issue
        2. Why it happens
        3. Fixed code
        4. Short explanation

        Be clear and structured.
        """
        response = call_llm(prompt)
        memory.add(input_text + " " + response)
        return response


debugger_agent = DebuggerAgent("debugger")
