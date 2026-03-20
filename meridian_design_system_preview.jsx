export default function MeridianDesignSystemPreview() {
  const coreColors = [
    { name: 'Primary', token: '--primary', hex: '#1C2F4A' },
    { name: 'Primary Deep', token: '--primary-deep', hex: '#132235' },
    { name: 'Primary Container', token: '--primary-container', hex: '#2E4768' },
    { name: 'Primary Soft', token: '--primary-soft', hex: '#C3D0E0' },
    { name: 'Secondary', token: '--secondary', hex: '#0E6B67' },
    { name: 'Secondary Bright', token: '--secondary-bright', hex: '#39B8AE' },
    { name: 'Signal Gold', token: '--signal-gold', hex: '#8B6A2B' },
    { name: 'Brand Blue', token: '--brand-blue', hex: '#2C7BE5' },
  ];

  const surfaceColors = [
    { name: 'Canvas', token: '--surface', hex: '#F7F6F2' },
    { name: 'Section', token: '--surface-low', hex: '#EFEEE8' },
    { name: 'Card', token: '--surface-lowest', hex: '#FFFFFF' },
    { name: 'Ink', token: '--on-surface', hex: '#1D232A' },
    { name: 'Muted Ink', token: '--on-surface-variant', hex: '#5B6470' },
    { name: 'Ghost Line', token: '--outline-variant', hex: '#D5D9DE' },
  ];

  const semanticColors = [
    { name: 'Positive', token: '--success', hex: '#0E6B67' },
    { name: 'Caution', token: '--warning', hex: '#8B6A2B' },
    { name: 'Critical', token: '--error', hex: '#B33A2F' },
  ];

  const typeRows = [
    { label: 'Display Large', font: 'Manrope', cls: 'text-[52px] font-semibold tracking-[-0.03em]', sample: '$4.2M' },
    { label: 'Display Medium', font: 'Manrope', cls: 'text-[38px] font-semibold tracking-[-0.02em]', sample: 'Revenue Intelligence' },
    { label: 'Headline Large', font: 'Manrope', cls: 'text-[26px] font-semibold', sample: 'Analyst Console' },
    { label: 'Headline Small', font: 'Manrope', cls: 'text-[18px] font-semibold', sample: 'Action Required' },
    { label: 'Title Medium', font: 'Inter', cls: 'text-[15px] font-semibold', sample: 'RUH → DXB' },
    { label: 'Body Medium', font: 'Inter', cls: 'text-[14px] font-normal', sample: 'Demand is down 12% vs forecast across the next 7 days.' },
    { label: 'Body Small', font: 'Inter', cls: 'text-[13px] font-normal', sample: 'Forecast gap: -15 seats' },
    { label: 'Label Small', font: 'Inter', cls: 'text-[11px] font-medium uppercase tracking-[0.18em]', sample: 'Last updated 08:45 UTC' },
  ];

  const iconColor = '#42536A';

  const Card = ({ children, className = '' }) => (
    <div className={`rounded-[20px] bg-white ${className}`}>{children}</div>
  );

  const Swatch = ({ name, token, hex }) => (
    <div className="rounded-2xl bg-white p-4 shadow-[0_18px_40px_rgba(20,34,53,0.04)]">
      <div className="h-20 rounded-xl" style={{ backgroundColor: hex }} />
      <div className="mt-4 text-sm font-semibold text-[#1D232A]">{name}</div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#5B6470]">{token}</div>
      <div className="mt-1 text-xs text-[#5B6470]">{hex}</div>
    </div>
  );

  const IconWrap = ({ children, label }) => (
    <div className="flex flex-col items-center gap-3 rounded-2xl bg-[#EFEEE8] p-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-[0_10px_24px_rgba(20,34,53,0.05)]">{children}</div>
      <div className="text-[11px] uppercase tracking-[0.14em] text-[#5B6470]">{label}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#1D232A]" style={{ fontFamily: 'Inter, Arial, sans-serif' }}>
      <div className="mx-auto max-w-7xl px-8 py-8">
        <div className="mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2E4768] via-[#1C2F4A] to-[#132235] p-10 text-white shadow-[0_28px_70px_rgba(19,34,53,0.18)]">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#C3D0E0]">Meridian Design System</div>
          <h1 className="mt-4 text-[54px] font-semibold tracking-[-0.04em]" style={{ fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>Premium Operating System for Revenue Teams</h1>
          <p className="mt-5 max-w-3xl text-[15px] leading-7 text-[#DCE5EF]">
            A more elevated airspace palette with deeper navy structure, restrained teal actions, warmer neutrals, and quieter iconography. The goal is to feel less like a dashboard and more like a premium command surface.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 space-y-6 xl:col-span-7">
            <Card className="bg-[#EFEEE8] p-7">
              <div className="mb-5">
                <div className="text-[22px] font-semibold" style={{ fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>Color System</div>
                <div className="mt-1 text-sm text-[#5B6470]">Deeper structure, softer neutrals, and more restrained accents</div>
              </div>

              <div className="mb-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#1C2F4A]">Core Brand Colors</div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {coreColors.map((c) => <Swatch key={c.token} {...c} />)}
              </div>

              <div className="mt-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#1C2F4A]">Surface Hierarchy</div>
              <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
                {surfaceColors.map((c) => <Swatch key={c.token} {...c} />)}
              </div>

              <div className="mt-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#1C2F4A]">Semantic Colors</div>
              <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
                {semanticColors.map((c) => <Swatch key={c.token} {...c} />)}
              </div>
            </Card>

            <Card className="bg-[#EFEEE8] p-7">
              <div className="mb-5">
                <div className="text-[22px] font-semibold" style={{ fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>Typography</div>
                <div className="mt-1 text-sm text-[#5B6470]">Manrope adds authority. Inter keeps the dense data calm and precise.</div>
              </div>
              <div className="space-y-5 rounded-[20px] bg-white p-7 shadow-[0_20px_50px_rgba(20,34,53,0.04)]">
                {typeRows.map((row) => (
                  <div key={row.label} className="grid grid-cols-12 items-baseline gap-3">
                    <div className="col-span-3 text-[11px] uppercase tracking-[0.16em] text-[#5B6470]">{row.label}</div>
                    <div className="col-span-2 text-xs text-[#5B6470]">{row.font}</div>
                    <div
                      className={`col-span-7 ${row.cls}`}
                      style={{ fontFamily: row.font === 'Manrope' ? 'Manrope, Inter, Arial, sans-serif' : 'Inter, Arial, sans-serif' }}
                    >
                      {row.sample}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="bg-[#EFEEE8] p-7">
              <div className="mb-5">
                <div className="text-[22px] font-semibold" style={{ fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>Icon Language</div>
                <div className="mt-1 text-sm text-[#5B6470]">More understated and premium: cleaner lines, less dashboard energy, more route intelligence and signal systems.</div>
              </div>
              <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
                <IconWrap label="Network">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="1.7"/><circle cx="18" cy="6" r="1.7"/><circle cx="12" cy="18" r="1.7"/><path d="M8 6h8"/><path d="M7.4 7.5l3.2 8"/><path d="M16.6 7.5l-3.2 8"/></svg>
                </IconWrap>
                <IconWrap label="Flights">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M3 16.2 21 12l-7.1-2.3-3-6.2-1.6.4 1.4 6.3-4.8 1.2z"/><path d="m10.7 10.1 3.1 1.7"/></svg>
                </IconWrap>
                <IconWrap label="Demand">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M4 18.5h16"/><path d="M5.5 14.8c2.3-4.2 4.7-6.1 6.7-6.1 2.4 0 4.1 1.4 6.3 5.2"/></svg>
                </IconWrap>
                <IconWrap label="Pricing">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.5v19"/><path d="M16.1 6.6H9.6a2.9 2.9 0 0 0 0 5.8h4.8a2.9 2.9 0 1 1 0 5.8H7.8"/></svg>
                </IconWrap>
                <IconWrap label="Alerts">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B33A2F" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8.3v4.8"/><path d="M12 17h.01"/><path d="M4.2 18.7h15.6L12 5.3z"/></svg>
                </IconWrap>
                <IconWrap label="Compare">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M5.2 17.2V7.6"/><path d="M12 17.2V4.5"/><path d="M18.8 17.2v-5.8"/><circle cx="5.2" cy="19" r="1.3"/><circle cx="12" cy="19" r="1.3"/><circle cx="18.8" cy="19" r="1.3"/></svg>
                </IconWrap>
              </div>
            </Card>
          </div>

          <div className="col-span-12 space-y-6 xl:col-span-5">
            <Card className="overflow-hidden bg-[#EFEEE8] p-4">
              <div className="rounded-[24px] bg-[#F7F6F2] p-4">
                <div className="mb-4 flex items-center justify-between rounded-[18px] bg-white px-5 py-4 shadow-[0_12px_32px_rgba(20,34,53,0.04)]">
                  <div>
                    <div className="text-[13px] font-semibold tracking-[0.16em] text-[#1C2F4A]">MERIDIAN</div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#5B6470]">Analyst Console</div>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#5B6470]">
                    <span>22 Mar</span>
                    <span>KSA Network</span>
                  </div>
                </div>

                <div className="rounded-[22px] bg-gradient-to-br from-[#2E4768] via-[#1C2F4A] to-[#132235] p-6 text-white shadow-[0_22px_50px_rgba(19,34,53,0.16)]">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      ['Revenue', '$4.2M', '+4.2%'],
                      ['Load Factor', '78%', '+2.1%'],
                      ['Yield', '-2.1%', 'At risk'],
                      ['RASK', '+3.5%', 'Healthy'],
                    ].map(([k, v, s]) => (
                      <div key={k} className="rounded-[16px] bg-white/6 p-4 backdrop-blur-[12px]">
                        <div className="text-[10px] uppercase tracking-[0.18em] text-[#C3D0E0]">{k}</div>
                        <div className="mt-2 text-[28px] font-semibold tracking-[-0.03em]" style={{ fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>{v}</div>
                        <div className="mt-1 text-xs text-[#DCE5EF]">{s}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-[20px] bg-[#EFEEE8] p-5">
                  <div className="text-[16px] font-semibold text-[#1C2F4A]" style={{ fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>Action Required</div>
                  <div className="mt-4 space-y-2 text-sm">
                    <div className="flex items-center justify-between rounded-[14px] bg-white px-4 py-3 shadow-[0_8px_20px_rgba(20,34,53,0.03)]">
                      <span>RUH → DXB</span>
                      <span className="text-[#B33A2F]">Pickup ↓ 18%</span>
                    </div>
                    <div className="flex items-center justify-between rounded-[14px] bg-[#F7F6F2] px-4 py-3">
                      <span>RUH → BOM</span>
                      <span className="text-[#8B6A2B]">Weak demand</span>
                    </div>
                    <div className="flex items-center justify-between rounded-[14px] bg-white px-4 py-3 shadow-[0_8px_20px_rgba(20,34,53,0.03)]">
                      <span>RUH → CAI</span>
                      <span className="text-[#0E6B67]">Opportunity</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-12 gap-4">
                  <div className="col-span-7 rounded-[20px] bg-white p-5 shadow-[0_12px_28px_rgba(20,34,53,0.04)]">
                    <div className="mb-4 text-[16px] font-semibold text-[#1C2F4A]" style={{ fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>Flight Grid</div>
                    <div className="space-y-2 text-[13px]">
                      <div className="grid grid-cols-4 text-[#5B6470]">
                        <span>Route</span><span>LF</span><span>Rev</span><span>Signal</span>
                      </div>
                      {[
                        ['RUH → DXB', '82%', '+3%', '#B33A2F'],
                        ['RUH → BOM', '65%', '-5%', '#8B6A2B'],
                        ['RUH → CAI', '91%', '+6%', '#0E6B67'],
                      ].map(([r, lf, rev, color], i) => (
                        <div key={r} className={`grid grid-cols-4 rounded-[14px] px-3 py-3 ${i % 2 === 0 ? 'bg-[#F9F8F4]' : 'bg-[#EFEEE8]'}`}>
                          <span>{r}</span>
                          <span>{lf}</span>
                          <span>{rev}</span>
                          <span style={{ color }}>●</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-5 rounded-[20px] bg-white p-5 shadow-[0_18px_36px_rgba(20,34,53,0.08)]">
                    <div className="text-[16px] font-semibold text-[#1C2F4A]" style={{ fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>Insight</div>
                    <div className="mt-3 text-[13px] leading-6 text-[#5B6470]">
                      Demand trend is down 12%. Competitor pricing is 8% lower. Forecast gap is -15 seats.
                    </div>
                    <button className="mt-5 rounded-[14px] bg-[#0E6B67] px-4 py-2.5 text-sm font-medium text-white shadow-[0_12px_24px_rgba(14,107,103,0.18)]">Apply Recommendation</button>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-[#EFEEE8] p-7">
              <div className="text-[22px] font-semibold" style={{ fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>Premium Notes</div>
              <div className="mt-4 space-y-3 text-sm leading-6 text-[#5B6470]">
                <p>Premium comes from restraint: deeper navy, quieter teal, warmer neutrals, and fewer loud accents.</p>
                <p>The interface should feel composed and expensive, with soft architectural rounding and shadows that read like ambient depth, not decoration.</p>
                <p>For icons, keep them thinner, cleaner, and more abstractly operational so the system feels high-end rather than utilitarian.</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
