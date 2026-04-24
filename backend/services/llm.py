import requests

OLLAMA_URL = "http://localhost:11434/api/chat"


def call_llm(prompt):
    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": "llama3",
                "messages": [
                    {
                        "role": "system",
                        "content": "You are an expert software engineer.",
                    },
                    {"role": "user", "content": prompt},
                ],
                "stream": False,
                "options": {"temperature": 0.7},
            },
            timeout=180,
        )
        response.raise_for_status()
        data = response.json()
        return data["message"]["content"]
    except requests.exceptions.Timeout:
        return "Error: LLM request timed out. Please try again."
    except requests.exceptions.ConnectionError:
        return "Error: Cannot connect to Ollama. Make sure Ollama is running on port 11434."
    except Exception as e:
        return f"Error calling LLM: {str(e)}"

