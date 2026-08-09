import os
import json

from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def analyze_scam(text: str, category: str = "Message"):

    prompt = f"""
You are ScamShield, an AI assistant that analyzes potentially
fraudulent or scam-related messages.

Analyze this content:

User selected category: {category}

--- START CONTENT ---
{text}
--- END CONTENT ---

Return ONLY a JSON object.

Do NOT use markdown.
Do NOT use ```json.
Do NOT add any explanation outside the JSON.

Use exactly this structure:

{{
    "risk_score": 0,
    "risk_level": "LOW",
    "scam_type": "Unknown",
    "red_flags": [],
    "explanation": "",
    "recommended_actions": [],
    "manipulation_tactic": ""
}}

Rules:

- risk_score must be between 0 and 100.
- risk_level must be LOW, MEDIUM, or HIGH.
- Identify the likely scam type if possible.
- red_flags must be an array of strings.
- recommended_actions must be an array of strings.
- Do not invent facts that are not present.
- Identify the main social-engineering or manipulation tactic being used.
- Examples include urgency, fear, authority impersonation, greed/reward,
  curiosity, trust-building, pressure, or secrecy.
- Keep manipulation_tactic short and understandable.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            } 
        ],
        temperature=0.1
    )

    result = response.choices[0].message.content.strip()

    print("\nAI RESPONSE:")
    print(result)

    # Remove markdown code fences if the model still adds them
    if result.startswith("```"):
        result = result.replace("```json", "")
        result = result.replace("```", "")

    result = result.strip()

    return json.loads(result)