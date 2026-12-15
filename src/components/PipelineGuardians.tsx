import React from 'react';
import { ShieldCheck, Lock, Zap, Cpu, Key } from 'lucide-react';

export const PipelineGuardians: React.FC = () => {
  const guardians = [
    {
      name: 'Pydantic Schema Gatekeeper',
      role: 'Rigorous Type Safety',
      desc: 'Validates all extracted RFQs, POs (e.g. PO #PW-8841), and invoices against strict Pydantic schemas before database write.',
      icon: <ShieldCheck size={24} color="#22d3ee" />,
      color: '#22d3ee',
      char: '🛡️',
    },
    {
      name: 'Human-in-the-Loop Exception Gate',
      role: '<95% Confidence Fail-Closed',
      desc: 'Automatically intercepts invoices with <95% extraction confidence or margin anomalies, routing to estimators before ERP commit.',
      icon: <Lock size={24} color="#c084fc" />,
      color: '#c084fc',
      char: '🚪',
    },
    {
      name: '14ms Cached Hybrid Model Router',
      role: 'Sub-20ms Telemetry SLA',
      desc: 'Blazing-fast classifier and field extractor paired with RAM vector caching, delivering 14ms cached lookup vs 420ms uncached.',
      icon: <Zap size={24} color="#34d399" />,
      color: '#34d399',
      char: '⚡',
    },
    {
      name: '3-Way Match Math Validator',
      role: '3%–8% Net Margin Defense',
      desc: 'Performs line-item sum checks across Quote vs PO vs Invoice to prevent discrepancy-driven profit erosion in physical-economy businesses.',
      icon: <Cpu size={24} color="#fbbf24" />,
      color: '#fbbf24',
      char: '🧮',
    },
    {
      name: 'Audited MCP & ERP Executioner',
      role: 'Sage, SAP & ProEst Sync',
      desc: 'Executes deterministic Model Context Protocol (MCP) and Computer-Use GUI write actions with full tenant isolation.',
      icon: <Key size={24} color="#f87171" />,
      color: '#f87171',
      char: '🤖',
    },
  ];

  return (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', boxSizing: 'border-box' }}>
      <div>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-purple)' }}>
          STAGE 3 & 4 — GOVERNANCE & EXECUTION GUARDIANS
        </span>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fff', margin: '0.2rem 0 0 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          🛡️ PatternWorks Pipeline Guardians & Exception Gates
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0.5rem 0 0 0', lineHeight: 1.5 }}>
          Five specialized guardians protecting distributors, logistics providers, and construction contractors against margin leakage and unauthorized ERP writes.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
        {guardians.map((g, idx) => (
          <div
            key={idx}
            style={{
              background: 'rgba(20, 22, 32, 0.8)',
              border: `1px solid ${g.color}40`,
              borderRadius: '16px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-15px',
                right: '-15px',
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                background: `${g.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
              }}
            >
              {g.char}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ padding: '0.4rem', borderRadius: '8px', background: `${g.color}15`, border: `1px solid ${g.color}40` }}>
                {g.icon}
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: g.color }}>
                  GUARDIAN #{idx + 1}
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>{g.name}</div>
              </div>
            </div>

            <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
              {g.role}
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
              {g.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
