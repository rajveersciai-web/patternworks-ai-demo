import React, { useState } from 'react';
import { TrendingUp, Shield, DollarSign } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  // Simulator state for PatternWorks Q1 2027 Pilot Deployments & Margin Defense
  const [distributors, setDistributors] = useState<number>(24);
  const [contractors, setContractors] = useState<number>(16);
  const [avgAcvK, setAvgAcvK] = useState<number>(95); // $40k to $250k
  const [netMarginTarget, setNetMarginTarget] = useState<number>(6); // 3% to 8%

  // Calculations for PatternWorks Simulator
  const totalPilotClients = distributors + contractors;
  const projectedARR_M = (totalPilotClients * avgAcvK) / 1000;
  const savedMarginPct = (netMarginTarget * 0.35).toFixed(1);
  const estimatedAnnualSavings_K = totalPilotClients * 145;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> PatternWorks Q1 2027 Pilot Trajectory, Margin Defense & ACV Simulator
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Deterministic growth trajectories, ERP ecosystem benchmarking (Sage, SAP, ProEst), and 3%–8% net margin defense simulator for $50M+ physical-economy enterprises.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Intent Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Chart 1: PatternWorks ARR Growth Trajectory ($1.2M in 2026 → $34.5M–$92M by 2031) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={16} color="#c084fc" /> PatternWorks ARR Trajectory ($1.2M → $92M)
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              72.1% CAGR
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Projected ARR scaling from $1.2M in 2026 to $28.4M baseline ($92M stretch) by 2031 across $50M+ distributors, logistics, and UK/US construction contractors.
          </p>
          
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px', padding: '1rem 0 0 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { year: '2026', arr: 1.2 },
              { year: '2027', arr: 3.8 },
              { year: '2028', arr: 9.5 },
              { year: '2029', arr: 21.0 },
              { year: '2030', arr: 46.0 },
              { year: '2031', arr: 92.0 },
            ].map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '140px' }}>
                  <div
                    title={`ARR: $${d.arr}M`}
                    style={{
                      width: '22px',
                      height: `${(d.arr / 95) * 100}%`,
                      background: 'linear-gradient(180deg, #c084fc, #7e22ce)',
                      borderRadius: '6px 6px 0 0',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{d.year}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#c084fc' }}>
            <span>● PatternWorks Projected ARR ($M)</span>
          </div>
        </div>

        {/* Chart 2: Physical-Economy ERP Ecosystem & Manual Processing Costs */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={16} color="#22d3ee" /> ERP Ecosystem & Manual Processing Burden
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Market Benchmark
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Comparing annual manual back-office processing hours and error leakage across legacy ERP workflows.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
            {[
              { name: 'Sage 300 / CRE Subcontractor Apps', hours: 14200, color: '#f43f5e' },
              { name: 'SAP ECC / S/4HANA Logistics', hours: 18500, color: '#34d399' },
              { name: 'ProEst Construction Estimating', hours: 11000, color: '#22d3ee' },
              { name: 'Manual PDF & Excel Spreadsheets', hours: 24000, color: '#c084fc' },
              { name: 'PatternWorks Automated Agent Studio', hours: 850, color: '#fbbf24' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{item.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: item.color, fontWeight: 700 }}>
                    {item.hours.toLocaleString()} hrs/yr
                  </span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{ width: `${Math.min(100, (item.hours / 25000) * 100)}%`, height: '100%', background: item.color, borderRadius: '5px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Interactive Q1 2027 Pilot ACV & Net Margin Simulator */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={16} color="#fbbf24" /> Interactive Pilot ACV & Net Margin Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Live Pilot Model
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Simulate annual contract value (ACV) and margin defense for $50M+ distributors and specialist construction contractors.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>$50M+ Distributors & Logistics</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#22d3ee' }}>{distributors} clients</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={distributors}
                onChange={(e) => setDistributors(parseInt(e.target.value))}
                style={{ accentColor: '#22d3ee' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>UK/US Construction Contractors</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#c084fc' }}>{contractors} contractors</span>
              </div>
              <input
                type="range"
                min="5"
                max="40"
                step="1"
                value={contractors}
                onChange={(e) => setContractors(parseInt(e.target.value))}
                style={{ accentColor: '#c084fc' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Average Pilot ACV ($k)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#34d399' }}>${avgAcvK}k / yr</span>
              </div>
              <input
                type="range"
                min="40"
                max="250"
                step="5"
                value={avgAcvK}
                onChange={(e) => setAvgAcvK(parseInt(e.target.value))}
                style={{ accentColor: '#34d399' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Operating Net Margin Baseline</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#fbbf24' }}>{netMarginTarget}% Net Margin</span>
              </div>
              <input
                type="range"
                min="3"
                max="8"
                step="0.5"
                value={netMarginTarget}
                onChange={(e) => setNetMarginTarget(parseFloat(e.target.value))}
                style={{ accentColor: '#fbbf24' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7other', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>PILOT ARR</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${projectedARR_M.toFixed(2)}M</div>
            </div>

            <div style={{ background: 'rgba(192, 132, 252, 0.08)', border: '1px solid rgba(192, 132, 252, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>MARGIN SECURED</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#c084fc', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>+{savedMarginPct}% Net</div>
            </div>

            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>ANNUAL SAVINGS</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${estimatedAnnualSavings_K.toLocaleString()}k</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
