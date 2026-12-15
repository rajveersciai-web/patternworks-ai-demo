import { useState, useEffect, useRef } from 'react';
import { IntentConsole } from './components/IntentConsole';
import { SystemArchitecture } from './components/SystemArchitecture';
import { SupernovaSpace3D } from './components/SupernovaSpace3D';
import { LivingRagPipeline } from './components/LivingRagPipeline';
import { PipelineGuardians } from './components/PipelineGuardians';
import { Terminal, Layers, Sparkles, Compass, Building, ShieldAlert } from 'lucide-react';
import './App.css';

function ScrollFadeCard({ children, style, className }: { children: React.ReactNode; style?: React.CSSProperties; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState<number>(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.bottom < 0) {
        const distancePast = -rect.bottom;
        const fadeProgress = Math.min(1, distancePast / 350);
        setOpacity(Math.max(0.15, 1 - fadeProgress * 0.85));
      } else {
        setOpacity(1);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={ref} style={{ ...style, opacity, transition: 'opacity 0.3s ease-out' }} className={className}>
      {children}
    </div>
  );
}

export function App() {
  const [isExecutingQuery, setIsExecutingQuery] = useState<boolean>(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 40) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExecuteQuery = () => {
    setIsExecutingQuery(true);
    setTimeout(() => setIsExecutingQuery(false), 4500);
  };

  return (
    <div className="app-root" style={{ position: 'relative', width: '100%', minHeight: '350vh' }}>
      {/* 3D Wireframe Globe Background */}
      <SupernovaSpace3D />

      {/* Transparent Auto-Hiding Header */}
      <nav
        className="navbar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '72px',
          background: 'transparent',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          borderBottom: 'none',
          boxShadow: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(1.5rem, 4vw, 3.5rem)',
          zIndex: 1000,
          transform: isHeaderVisible ? 'translateY(0)' : 'translateY(-100%)',
          opacity: isHeaderVisible ? 1 : 0,
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #c084fc, #22d3ee)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#0a0b10',
            boxShadow: '0 0 25px rgba(192, 132, 252, 0.5)'
          }}>
            <Sparkles size={20} />
          </div>
          <span style={{ color: '#fff', fontWeight: 800, letterSpacing: '0.5px' }}>PatternWorks</span>
        </div>

        <div className="nav-links" style={{ background: 'rgba(10, 11, 16, 0.4)', backdropFilter: 'blur(16px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', padding: '0.4rem' }}>
          <a href="#stage1" className="nav-btn active">
            <Compass size={16} /> 01. Intake & Router
          </a>
          <a href="#stage2" className="nav-btn">
            <Terminal size={16} /> 02. 3-Way Match & RAG
          </a>
          <a href="#stage3" className="nav-btn">
            <Layers size={16} /> 03. MCP & ERP Execution
          </a>
        </div>

        <div className="nav-actions">
          <div className="status-indicator" style={{ background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', border: '1px solid rgba(34, 211, 238, 0.3)' }}>
            <span className="status-dot" style={{ backgroundColor: '#22d3ee', boxShadow: '0 0 10px #22d3ee' }} />
            <span>Q1 2027 Pilot Core Active</span>
          </div>
        </div>
      </nav>

      {/* Main Container with Document Flow */}
      <main className="main-container" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        
        {/* STAGE 1: PatternWorks Hero & Intent Console (Top Half of Page) */}
        <section id="stage1" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 4rem', boxSizing: 'border-box' }}>
          <div>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(192, 132, 252, 0.15)', color: '#c084fc', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(192, 132, 252, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <Building size={14} /> CEO PatternWorks Core • Q1 2027 Pilot Deployments (getpatternworks.com)
              </div>
              <h1 style={{ fontSize: 'clamp(2.3rem, 4.5vw, 3.8rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem', lineHeight: 1.1, textShadow: '0 0 40px rgba(192,132,252,0.4)' }}>
                PatternWorks — Physical-Economy Back-Office Agent Studio
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
                Autonomous agent architecture engineered for $50M+ distributors, logistics providers, manufacturers, and UK/US specialist construction contractors operating on razor-thin 3%–8% net margins.
              </p>
            </div>

            <IntentConsole onExecuteQuery={handleExecuteQuery} />
          </div>
        </section>

        {/* STAGE 2: Living Email-to-Legacy-ERP RAG Motion Pipeline */}
        <ScrollFadeCard>
          <section id="stage2" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 4rem', boxSizing: 'border-box' }}>
            <div>
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(56, 189, 248, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  <Terminal size={14} /> 4-Stage Email-to-Legacy-ERP Pipeline
                </div>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
                  Unstructured Intake & Hybrid Model Router
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
                  Watch live JSON payloads traverse messy RFQs, PO #PW-8841 Steel & Structural Fabrication, hybrid 14ms cached lookup telemetry vs. 420ms uncached, and Pydantic 3-way match validation.
                </p>
              </div>

              <LivingRagPipeline isExecuting={isExecutingQuery} />
            </div>
          </section>
        </ScrollFadeCard>

        {/* STAGE 3: Zero-Trust Guardians & System Architecture */}
        <ScrollFadeCard>
          <section id="stage3" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 6rem', boxSizing: 'border-box' }}>
            <div>
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(74, 222, 128, 0.15)', color: '#4ade80', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(74, 222, 128, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  <ShieldAlert size={14} /> Stage 3 & 4 • Exception Gate & ERP Execution
                </div>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
                  Fail-Closed Exception Gate & Audited MCP Write Actions
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
                  Enforcing sub-95% confidence human-in-the-loop exception gating and deterministic Model Context Protocol (MCP) write dispatches into Sage, SAP, and ProEst without margin erosion.
                </p>
              </div>

              <PipelineGuardians />

              <div style={{ marginTop: '3rem' }}>
                <SystemArchitecture />
              </div>
            </div>
          </section>
        </ScrollFadeCard>

      </main>

      {/* Executive Attribution Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 20,
        background: 'rgba(10, 11, 16, 0.9)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '2.5rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600, fontFamily: 'var(--font-sans)' }}>
            PatternWorks — Physical-Economy Back-Office Agent Studio (getpatternworks.com) • Built by Rajveer Singh Sethi
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.90rem' }}>|</span>
          <a
            href="https://github.com/rajveersciai-web"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#22d3ee', fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none' }}
          >
            GitHub
          </a>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.90rem' }}>|</span>
          <a
            href="https://www.linkedin.com/in/rajveer-singh-sethi-073783438/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#22d3ee', fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none' }}
          >
            LinkedIn
          </a>
        </div>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'rgba(34, 211, 238, 0.08)',
          border: '1px solid rgba(34, 211, 238, 0.25)',
          padding: '0.3rem 0.9rem',
          borderRadius: '20px',
          color: '#22d3ee',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
        }}>
          Email-to-Legacy-ERP • 3%–8% Net Margin Defense • Sage, SAP, ProEst
        </div>
      </footer>
    </div>
  );
}

export default App;
