from .base import BaseAgent
from services.llm import call_llm
from services.memory import memory


class ExecutorAgent(BaseAgent):
    def __init__(self, name):
        super().__init__(name)

    def run(self, code):
        """
        Simulate execution of generated code and return sample input/output.
        Detects language and simulates realistic CLI output.
        """
        past_context = memory.search(code)

        # Detect if code is Python
        is_python = "def " in code or "import " in code or "print(" in code
        lang_hint = "Python" if is_python else "the detected language"

        prompt = f"""
        You are a code execution simulator. You do NOT generate new code — you only simulate how the provided code would run.

        Previous context:
        {past_context}

        Analyze the following {lang_hint} code and simulate its execution:

        ```
        {code}
        ```

        Respond ONLY with the following structured simulation:

        ---
        ## ▶️ Execution Simulation

        ### 1. Sample Input
        (If the code accepts user input, show realistic sample inputs. If it has no input, write "None required")

        ### 2. Expected Output
        Show the exact terminal/CLI output the code would produce. Format it as a realistic console log.

        ### 3. Step-by-Step Trace
        Briefly trace through the execution flow (e.g., function calls, variable states, loop iterations).

        ### 4. Edge Case
        Show what happens with one edge case input (e.g., empty input, large number, invalid data).

        ---

        Rules:
        - NEVER rewrite or modify the code
        - ONLY simulate how it runs
        - Use monospace-style formatting for terminal output
        - Keep output clean, realistic, and well-structured
        """

        response = call_llm(prompt)
        memory.add(code + " " + response)
        return response


executor_agent = ExecutorAgent("executor")

