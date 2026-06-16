import os
import json
from abc import ABC, abstractmethod
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()

class AIProvider(ABC):
    @abstractmethod
    def generate_json_response(self, prompt: str, schema) -> dict:
        """Generates a JSON response matching the given Pydantic schema."""
        pass

class GeminiProvider(AIProvider):
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
        if not api_key:
            print("WARNING: GEMINI_API_KEY environment variable not set. API calls will fail.")
        
        self.client = genai.Client(api_key=api_key)

    def generate_json_response(self, prompt: str, schema) -> dict:
        try:
            response = self.client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=schema,
                    temperature=0.2,
                ),
            )
            return json.loads(response.text)
        except Exception as e:
            print(f"Error calling Gemini API: {e}")
            raise e

# Singleton accessor
_ai_service = None

def get_ai_service() -> AIProvider:
    global _ai_service
    if _ai_service is None:
        _ai_service = GeminiProvider()
    return _ai_service
