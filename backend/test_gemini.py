from google import genai
from app.config import settings

client = genai.Client(api_key=settings.gemini_api_key)

response = client.models.generate_content(
    model="gemini-3.5-flash",
    contents="Reply with exactly: Gemini connection successful"
)

print(response.text)