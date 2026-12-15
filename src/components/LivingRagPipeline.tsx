import React, { useState, useEffect } from 'react';
import { Activity, Play, CheckCircle2 } from 'lucide-react';

interface LivingRagPipelineProps {
  isExecuting?: boolean;
}

export const LivingRagPipeline: React.FC<LivingRagPipelineProps> = ({ isExecuting }) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const steps = [
    { title: '1. Unstructured Intake', sub: 'Messy RFQs & PO #PW-8841', icon: '📄' },
    { title: '2. Hybrid Model Router', sub: '14ms Cached vs 420ms', icon: '⚡' },
    { title: '3. 3-Way Match Rules', sub: 'Quote vs PO vs Invoice', icon: '🧮' },
    { title: '4. Pydantic Schema', sub: 'Rigorous Type Safety', icon: '🛡️' },
    { title: '5. Exception Gate', sub: '<95% Conf. Human-in-Loop', icon: '🚪' },
    { title: '6. Tenant Isolation', sub: 'Secure SQLite RLS', icon: '🗄️' },
    { title: '7. Audited MCP Write', sub: 'Deterministic GUI Action', icon: '🤖' },
    { title: '8. Legacy ERP Sync', sub: 'Sage, SAP, ProEst Commit', icon: '🔗' },
    { title: '9. Margin Protection', sub: '3%–8% Net Margin Secure', icon: '📈' },
  ];

  const runAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveStep(0);

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current < steps.length) {
        setActiveStep(current);
      } else {
        clearInterval(interval);
        setIsAnimating(false);
      }
    }, 450);
  };

  useEffect(() => {
    if (isExecuting) {
      runAnimation();
    }
  }, [isExecuting]);

  return (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>
            STAGE 1 & 2 — EMAIL-TO-LEGACY-ERP PIPELINE
          </span>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fff', margin: '0.2rem 0 0 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} color="#22d3ee" /> The Living Email-to-Legacy-ERP Motion Pipeline
          </h2>
        </div>
        <button
          onClick={runAnimation}
          disabled={isAnimating}
          className="btn-primary"
          style={{ fontSize: '0.85rem', padding: '0.5rem 1.2rem' }}
        >
          <Play size={14} /> {isAnimating ? 'Pipeline Running...' : 'Replay Pipeline Motion'}
        </button>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, lineHeight: 1.5 }}>
        Watch live document execution as PO #PW-8841 (Steel & Structural Fabrication) traverses unstructured intake, 14ms cached hybrid routing, 3-way match validation, and fail-closed ERP commits.
      </p>

      {/* Pipeline Track Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', position: 'relative', marginTop: '1rem' }}>
        {steps.map((step, idx) => {
          const isActive = activeStep === idx;
          const isPassed = activeStep > idx;

          return (
            <div
              key={idx}
              style={{
                background: isActive ? 'rgba(34, 211, 238, 0.15)' : isPassed ? 'rgba(34, 211, 238, 0.05)' : 'rgba(20, 22, 32, 0.7)',
                border: isActive ? '2px solid #22d3ee' : isPassed ? '1px solid rgba(34, 211, 238, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '14px',
                padding: '1rem 0.75rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '0.4rem',
                position: 'relative',
                boxShadow: isActive ? '0 0 25px rgba(34, 211, 238, 0.3)' : 'none',
                transition: 'all 0.3s ease',
                transform: isActive ? 'translateY(-4px)' : 'none',
              }}
            >
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-32px',
                    background: '#22d3ee',
                    color: '#0a0b10',
                    fontSize: '1.25rem',
                    padding: '2px 8px',
                    borderRadius: '50%',
                    boxShadow: '0 0 15px rgba(34, 211, 238, 0.8)',
                    animation: 'bounce 0.8s infinite alternate',
                  }}
                >
                  ⚡
                </div>
              )}

              <div style={{ fontSize: '1.5rem' }}>{step.icon}</div>
              <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                Stage {idx + 1}
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>{step.title}</div>
              <div style={{ fontSize: '0.75rem', color: isPassed || isActive ? '#22d3ee' : 'var(--text-secondary)' }}>
                {step.sub}
              </div>

              {isPassed && (
                <div style={{ position: 'absolute', top: '8px', right: '8px', color: '#34d399' }}>
                  <CheckCircle2 size={14} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
