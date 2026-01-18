import pdfplumber
import os
from models import Contract, Clause
import openai
from typing import List

def extract_text_from_pdf(file_path: str) -> str:
    """Extract text from a PDF file using pdfplumber."""
    text = ""
    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() or ""
    return text

def analyze_contract(contract: Contract) -> Contract:
    """Analyze the contract using AI logic (with mock fallback)."""
    # Mock AI analysis for demo purposes
    # In a real implementation, this would use LLM for clause extraction

    mock_clauses = [
        Clause(name="Termination", text="This agreement may be terminated by either party with 30 days notice."),
        Clause(name="Payment", text="Payment terms are net 30 days from invoice date."),
        Clause(name="Liability", text="Liability is limited to the amount paid under this agreement.")
    ]

    # Simple rule-based risk scoring
    risk_score = 0
    if "termination" in contract.clauses[0].text.lower():
        risk_score += 1
    if "payment" in contract.clauses[1].text.lower():
        risk_score += 1
    if "liability" in contract.clauses[2].text.lower():
        risk_score += 2

    if risk_score <= 1:
        risk_level = "Low"
        explanation = "This contract has standard terms with minimal risk."
    elif risk_score <= 3:
        risk_level = "Medium"
        explanation = "This contract has some potentially concerning clauses that should be reviewed."
    else:
        risk_level = "High"
        explanation = "This contract contains high-risk clauses that require immediate attention."

    # Try to use OpenAI if API key is available
    try:
        openai_api_key = os.getenv("OPENAI_API_KEY")
        if openai_api_key:
            openai.api_key = openai_api_key
            # Use GPT for more sophisticated analysis
            prompt = f"Analyze this contract text and extract key clauses (Termination, Payment, Liability). Provide risk assessment in simple business language.\n\nContract text: {contract.clauses[0].text + contract.clauses[1].text + contract.clauses[2].text}"
            response = openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=500
            )
            ai_analysis = response.choices[0].message.content
            # Parse AI response (simplified)
            if "high risk" in ai_analysis.lower():
                risk_level = "High"
            elif "medium risk" in ai_analysis.lower():
                risk_level = "Medium"
            else:
                risk_level = "Low"
            explanation = ai_analysis
    except Exception as e:
        # Fallback to mock logic
        pass

    return Contract(
        id=contract.id,
        clauses=mock_clauses,
        risk_level=risk_level,
        explanation=explanation,
        signers=contract.signers
    )
