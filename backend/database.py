import sqlite3
import json
import os
from typing import List, Dict, Any, Optional

DB_PATH = os.path.join(os.path.dirname(__file__), "spatial_studio.db")

def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db() -> None:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS knowledge_chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tenant_id TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            embedding TEXT,
            metadata TEXT
        )
    """)
    conn.commit()
    
    # Check chunk count; if less than 15, re-seed with PatternWorks architecture and tenant chunks
    cursor.execute("SELECT COUNT(*) as count FROM knowledge_chunks")
    row = cursor.fetchone()
    if not row or row["count"] < 15:
        cursor.execute("DELETE FROM knowledge_chunks")
        seed_chunks = [
            # PatternWorks Core & CEO Niles Chang Chunks
            (
                "patternworks_core",
                "CEO Niles Chang & Q1 2027 Pilot Deployments",
                "Led by Co-Founder & CEO Niles Chang, PatternWorks (getpatternworks.com) delivers the premier physical-economy back-office agent studio for Q1 2027 pilot deployments across $50M+ distributors, logistics providers, manufacturers, and UK/US specialist construction contractors operating on tight 3%–8% net margins.",
                json.dumps([0.19, 0.88, 0.36, 0.75]),
                json.dumps({"category": "leadership", "ceo": "Niles Chang", "domain": "Physical-Economy Back-Office"})
            ),
            (
                "patternworks_core",
                "Stage 1: Unstructured Intake & Messy RFQs",
                "PatternWorks Stage 1 ingests messy RFQs, Vendor PDFs, Purchase Orders (e.g. PO #PW-8841 Steel & Structural Fabrication), Bills of Lading, and Excel spec sheets with flawless multi-format extraction.",
                json.dumps([0.25, 0.81, 0.43, 0.68]),
                json.dumps({"category": "architecture", "stage": "1_intake", "sample_po": "PO #PW-8841"})
            ),
            (
                "patternworks_core",
                "Stage 2: Hybrid Model Router & SKU Matching",
                "PatternWorks Stage 2 pairs a lightning-fast classifier and field extractor with frontier LLM reasoning for ambiguous SKU matching, showcasing 14ms cached lookup telemetry vs. 420ms uncached.",
                json.dumps([0.22, 0.85, 0.39, 0.71]),
                json.dumps({"category": "architecture", "stage": "2_router", "latency_cached_ms": 14, "latency_uncached_ms": 420})
            ),
            (
                "patternworks_core",
                "Stage 3: 3-Way Match Rules & Exception Gate",
                "PatternWorks Stage 3 executes cross-field mathematical validation (line-item sum checks across Quote vs. PO vs. Invoice) with strict Pydantic schemas and a fail-closed Human-in-the-Loop Exception Gate (<95% confidence or margin anomaly flags).",
                json.dumps([0.28, 0.79, 0.45, 0.66]),
                json.dumps({"category": "architecture", "stage": "3_validation", "erp_targets": ["Sage", "SAP", "ProEst"]})
            ),
            (
                "patternworks_core",
                "Stage 4: Audited MCP & Computer-Use Execution",
                "PatternWorks Stage 4 provides audited, deterministic Model Context Protocol (MCP) & Computer-Use GUI write actions with full tenant isolation before committing transactions to legacy ERPs like Sage, SAP, or ProEst.",
                json.dumps([0.31, 0.76, 0.48, 0.63]),
                json.dumps({"category": "architecture", "stage": "4_execution", "compliance": "audited_mcp"})
            ),
            (
                "margin_protection",
                "3%–8% Net Margin Defense for Physical Economy",
                "Physical-economy distributors, logistics providers, and construction contractors operate on razor-thin 3%–8% net margins where manual data entry errors and line-item discrepancies directly erode profitability. PatternWorks automates exact 3-way matching to secure bottom-line margins.",
                json.dumps([0.33, 0.65, 0.81, 0.47]),
                json.dumps({"category": "margins", "target_margin_pct": "3-8%"})
            ),
            (
                "margin_protection",
                "PO #PW-8841 Steel & Structural Fabrication Audit",
                "Automated reconciliation of PO #PW-8841 for Steel & Structural Fabrication, comparing vendor mill certificates, bill of lading weights, and invoice unit pricing to ensure zero margin leakage.",
                json.dumps([0.30, 0.68, 0.78, 0.50]),
                json.dumps({"category": "audit", "po": "PW-8841"})
            ),
            (
                "margin_protection",
                "UK & US Specialist Construction Contractors",
                "Customized back-office workflows for specialist subcontractors and general contractors integrating with ProEst, Sage 300 CRE, and ERP systems to accelerate pay applications and subcontractor compliance.",
                json.dumps([0.27, 0.72, 0.74, 0.52]),
                json.dumps({"category": "vertical", "geography": "UK and US"})
            ),
            (
                "erp_integration",
                "Legacy ERP Integration (SAP, Sage, ProEst)",
                "Seamless, secure bidirectional connectors to legacy enterprise resource planning systems, maintaining strict ACID compliance, audit trails, and zero unauthorized writes.",
                json.dumps([0.77, 0.22, 0.57, 0.91]),
                json.dumps({"category": "integration", "systems": ["Sage", "SAP", "ProEst"]})
            ),
            (
                "erp_integration",
                "Human-in-the-Loop Exception Gate (<95% Confidence)",
                "Fails closed automatically when extraction confidence drops below 95% or when price variance exceeds net margin thresholds, routing flagged invoices directly to senior estimators and back-office supervisors.",
                json.dumps([0.75, 0.24, 0.59, 0.89]),
                json.dumps({"category": "governance", "threshold": "95%"})
            ),
            (
                "erp_integration",
                "High-Volume Distributor & Logistics Automation",
                "Automating high-throughput invoice processing and bill-of-lading matching for $50M+ wholesale distributors and third-party logistics (3PL) fleet operators.",
                json.dumps([0.79, 0.20, 0.61, 0.93]),
                json.dumps({"category": "distributors", "scale": "$50M+"})
            ),
            (
                "erp_integration",
                "Deterministic Pydantic Schema Validation",
                "Every extracted document field is validated against rigorous Pydantic schemas before any database write or ERP API dispatch occurs.",
                json.dumps([0.81, 0.19, 0.63, 0.95]),
                json.dumps({"category": "schema", "validation": "pydantic"})
            ),
            # Legacy Tenants for test compatibility
            (
                "agentpress",
                "Vector Knowledge Index v4",
                "Primary embedding space for tenant telemetry, autonomous agent orchestration, and behavioral analytics across distributed nodes.",
                json.dumps([0.15, 0.88, 0.32, 0.74]),
                json.dumps({"category": "telemetry", "version": "4.2"})
            ),
            (
                "timple_ai",
                "Timple Neural Synthesizer",
                "Advanced spatial AI agent framework for predictive workflow automation and real-time visualization dashboards.",
                json.dumps([0.31, 0.62, 0.84, 0.45]),
                json.dumps({"category": "ai_core", "framework": "Timple-v3"})
            ),
            (
                "irukadark",
                "Irukadark Low-Latency Grid",
                "Ultra-fast edge computing mesh engineered to achieve sub-100ms micro-task execution across distributed geographic zones.",
                json.dumps([0.76, 0.21, 0.55, 0.90]),
                json.dumps({"category": "edge", "latency_target_ms": 100})
            )
        ]
        
        cursor.executemany("""
            INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
            VALUES (?, ?, ?, ?, ?)
        """, seed_chunks)
        conn.commit()
    conn.close()

def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, tenant_id, title, content, embedding, metadata
        FROM knowledge_chunks
        WHERE tenant_id = ?
    """, (tenant_id.lower().strip(),))
    rows = cursor.fetchall()
    conn.close()
    
    results = []
    for r in rows:
        emb = []
        try:
            if r["embedding"]:
                emb = json.loads(r["embedding"])
        except Exception:
            emb = []
            
        meta = {}
        try:
            if r["metadata"]:
                meta = json.loads(r["metadata"])
        except Exception:
            meta = {}
            
        results.append({
            "chunk_id": r["id"],
            "tenant_id": r["tenant_id"],
            "title": r["title"],
            "content": r["content"],
            "embedding": emb,
            "metadata": meta
        })
    return results
