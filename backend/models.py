from pydantic import BaseModel
from typing import List, Dict, Optional

class Clause(BaseModel):
    name: str
    text: str

class Contract(BaseModel):
    id: str
    clauses: List[Clause]
    risk_level: str  # Low, Medium, High
    explanation: str
    signers: List[Dict[str, str]]  # [{"name": "John", "status": "Pending"}]

class DashboardMetrics(BaseModel):
    total_contracts: int
    high_risk_count: int
    pending_signatures: int

class UploadResponse(BaseModel):
    contract_id: str
    message: str

class AnalyzeResponse(BaseModel):
    contract: Contract
