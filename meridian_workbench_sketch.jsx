import { useState } from "react";

// ── Design Tokens ──────────────────────────────────────────────────────────────
const C = {
  primary: '#1C2F4A', primaryDeep: '#132235', primaryCont: '#2E4768',
  primarySoft: '#C3D0E0', secondary: '#0E6B67', secondaryBright: '#39B8AE',
  gold: '#8B6A2B', blue: '#2C7BE5', canvas: '#F7F6F2', section: '#EFEEE8',
  card: '#FFFFFF', ink: '#1D232A', muted: '#5B6470', ghost: '#D5D9DE',
  pos: '#0E6B67', cau: '#8B6A2B', crit: '#B33A2F',
  posLight: '#E3F5F4', cauLight: '#FAF4E8', critLight: '#FBEEEC',
};

// ── Zone Label Component (annotation callout) ─────────────────────────────────
const ZoneLabel = ({ text, color = C.blue, top, left, right, bottom, arrow = 'left' }) => (
  <div style={{
    position: 'absolute', top, left, right, bottom, zIndex: 20,
    display: 'flex', alignItems: 'center', gap: 6, pointerEvents: 'none',
  }}>
    {arrow === 'right' && <div style={{ flex: 1, height: 1, background: color, minWidth: 24 }} />}
    <div style={{
      background: color, color: '#fff', fontSize: 9, fontWeight: 700,
      letterSpacing: '0.14em', textTransform: 'uppercase', padding: '3px 8px',
      borderRadius: 4, whiteSpace: 'nowrap',
    }}>{text}</div>
    {arrow === 'left' && <div style={{ flex: 1, height: 1, background: color, minWidth: 24 }} />}
  </div>
);

// ── Wireframe Box ─────────────────────────────────────────────────────────────
const WireBox = ({ children, style = {}, dashed = false, color = C.ghost }) => (
  <div style={{
    border: `${dashed ? '1.5px dashed' : '1px solid'} ${color}`,
    borderRadius: 6, ...style,
  }}>{children}</div>
);

// ── Signal Dot ────────────────────────────────────────────────────────────────
const Dot = ({ signal }) => {
  const clr = signal === 'critical' ? C.crit : signal === 'caution' ? C.cau : C.pos;
  return <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: clr, flexShrink: 0 }} />;
};

// ── Sketch Annotation Arrow ───────────────────────────────────────────────────
const Note = ({ text, style = {} }) => (
  <div style={{
    position: 'absolute', fontSize: 10, color: C.blue, fontStyle: 'italic',
    fontFamily: 'Inter, Arial, sans-serif', lineHeight: 1.4, zIndex: 30,
    background: 'rgba(255,255,255,0.92)', padding: '3px 7px', borderRadius: 4,
    border: `1px solid ${C.blue}22`, ...style,
  }}>{text}</div>
);

// ══════════════════════════════════════════════════════════════════════════════
// SKETCH 1 — Full Workbench (Grid View)
// ══════════════════════════════════════════════════════════════════════════════
function SketchGrid() {
  const routes = [
    {
      route: 'RUH → DXB', signal: 'mixed',
      rows: [
        { fn: 'SV101', date: '01 Apr', dow: 'Wed', dto: '2d', bkd: '168/174', lf: '96.6%', dlf: '+3.2pt', rev: '$52.4K', drev: '+8.1%', ownF: '$649', cmpF: '$599', fcst: '174', gap: '+6', p7d: '+4', signal: 'healthy', alerts: 0 },
        { fn: 'SV101', date: '03 Apr', dow: 'Fri', dto: '4d', bkd: '142/174', lf: '81.6%', dlf: '+2.3pt', rev: '$42.8K', drev: '+4.2%', ownF: '$449', cmpF: '$419', fcst: '158', gap: '−16', p7d: '−8', signal: 'caution', alerts: 2 },
        { fn: 'SV103', date: '04 Apr', dow: 'Sat', dto: '5d', bkd: '98/174',  lf: '56.3%', dlf: '−8.4pt', rev: '$28.9K', drev: '−11.2%',ownF: '$349', cmpF: '$299', fcst: '130', gap: '−32', p7d: '−18', signal: 'critical', alerts: 3 },
        { fn: 'SV101', date: '06 Apr', dow: 'Mon', dto: '7d', bkd: '88/174',  lf: '50.6%', dlf: '−5.1pt', rev: '$24.2K', drev: '−7.8%', ownF: '$299', cmpF: '$279', fcst: '145', gap: '−57', p7d: '−12', signal: 'critical', alerts: 1 },
      ],
    },
    {
      route: 'RUH → BOM', signal: 'critical',
      rows: [
        { fn: 'SV201', date: '02 Apr', dow: 'Thu', dto: '3d', bkd: '198/256', lf: '77.3%', dlf: '−1.2pt', rev: '$68.4K', drev: '+2.1%', ownF: '$529', cmpF: '$479', fcst: '220', gap: '−22', p7d: '−6', signal: 'caution', alerts: 1 },
        { fn: 'SV201', date: '05 Apr', dow: 'Sun', dto: '6d', bkd: '142/256', lf: '55.5%', dlf: '−12.3pt',rev: '$48.2K', drev: '−14.1%',ownF: '$429', cmpF: '$399', fcst: '200', gap: '−58', p7d: '−22', signal: 'critical', alerts: 4 },
      ],
    },
    {
      route: 'RUH → CAI', signal: 'healthy',
      rows: [
        { fn: 'SV301', date: '01 Apr', dow: 'Wed', dto: '2d', bkd: '182/189', lf: '96.3%', dlf: '+5.4pt', rev: '$44.2K', drev: '+12.3%',ownF: '$449', cmpF: '$499', fcst: '189', gap: '+7', p7d: '+8', signal: 'healthy', alerts: 0 },
        { fn: 'SV301', date: '04 Apr', dow: 'Sat', dto: '5d', bkd: '156/189', lf: '82.5%', dlf: '+1.8pt', rev: '$37.8K', drev: '+5.6%', ownF: '$349', cmpF: '$369', fcst: '170', gap: '−14', p7d: '+2', signal: 'healthy', alerts: 0 },
      ],
    },
  ];

  const colHdr = (label, sub, w) => (
    <div style={{ width: w, flexShrink: 0, padding: '0 6px' }}>
      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.primarySoft }}>{label}</div>
      {sub && <div style={{ fontSize: 8, color: 'rgba(195,208,224,0.6)', marginTop: 1 }}>{sub}</div>}
    </div>
  );

  const Cell = ({ v, w, color, bold, dim, align = 'left' }) => (
    <div style={{
      width: w, flexShrink: 0, padding: '0 6px', fontSize: 11,
      fontWeight: bold ? 600 : 400,
      color: color || (dim ? C.muted : C.ink),
      textAlign: align,
    }}>{v}</div>
  );

  const dColor = (v) => {
    if (typeof v === 'string') {
      if (v.startsWith('+')) return C.pos;
      if (v.startsWith('−') || v.startsWith('-')) return C.crit;
    }
    return C.muted;
  };

  return (
    <div style={{ fontFamily: 'Inter, Arial, sans-serif', background: C.canvas, minHeight: '100vh', display: 'flex' }}>

      {/* ── Left Nav Sidebar ── */}
      <div style={{
        width: 56, background: C.primaryDeep, flexShrink: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        paddingTop: 16, gap: 4, position: 'relative',
      }}>
        {/* Logo */}
        <div style={{ width: 32, height: 32, borderRadius: 8, background: C.primaryCont, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, background: C.secondaryBright }} />
        </div>
        {/* Nav Items */}
        {[
          { icon: '⌂', label: 'Home', active: false },
          { icon: '⊞', label: 'Workbench', active: true },
          { icon: '△', label: 'Alerts', active: false },
          { icon: '∿', label: 'Forecast', active: false },
          { icon: '◉', label: 'Market', active: false },
          { icon: '☰', label: 'Reports', active: false },
        ].map(({ icon, label, active }) => (
          <div key={label} title={label} style={{
            width: 40, height: 40, borderRadius: 10, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: active ? C.primaryCont : 'transparent',
            color: active ? C.secondaryBright : C.primarySoft,
            fontSize: 16, marginBottom: 2,
            boxShadow: active ? `0 0 0 1px ${C.secondaryBright}44` : 'none',
          }}>
            {icon}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ width: 30, height: 30, borderRadius: '50%', background: C.primaryCont, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: C.primarySoft, fontWeight: 700 }}>AR</div>

        {/* Zone Label */}
        <ZoneLabel text="Left Nav — 7 modules" top={-18} left={60} color={C.muted} />
      </div>

      {/* ── Main Content ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* ── Top Bar ── */}
        <div style={{
          height: 48, background: C.card, borderBottom: `1px solid ${C.ghost}`,
          display: 'flex', alignItems: 'center', padding: '0 20px',
          gap: 12, flexShrink: 0, position: 'relative',
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: C.primary, fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>MERIDIAN</div>
          <div style={{ width: 1, height: 20, background: C.ghost }} />
          <div style={{ fontSize: 12, color: C.muted }}>KSA International Network</div>
          <div style={{ flex: 1 }} />
          {/* Search */}
          <div style={{ height: 28, width: 180, borderRadius: 8, border: `1px solid ${C.ghost}`, background: C.canvas, display: 'flex', alignItems: 'center', padding: '0 10px', gap: 6 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <span style={{ fontSize: 11, color: C.muted }}>Search flights, routes…</span>
          </div>
          {/* Alert bell */}
          <div style={{ position: 'relative' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="1.8"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <div style={{ position: 'absolute', top: -4, right: -4, width: 14, height: 14, borderRadius: '50%', background: C.crit, border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 7, color: 'white', fontWeight: 700 }}>12</div>
          </div>
          <ZoneLabel text="Top Bar — search · alerts · profile" top={50} right={0} color={C.muted} arrow="right" />
        </div>

        {/* ── Workbench Header ── */}
        <div style={{ background: C.card, borderBottom: `1px solid ${C.ghost}`, padding: '12px 20px', flexShrink: 0, position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: C.ink, fontFamily: 'Manrope, Inter, Arial, sans-serif', letterSpacing: '-0.02em' }}>Workbench</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>Portfolio: KSA International · Analyst: Ashutosh R. · 11 flights active</div>
            </div>
            <div style={{ flex: 1 }} />
            {/* Date range */}
            <div style={{ height: 30, borderRadius: 8, border: `1px solid ${C.ghost}`, padding: '0 12px', display: 'flex', alignItems: 'center', gap: 6, background: C.canvas }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <span style={{ fontSize: 11, color: C.ink }}>01 Apr – 14 Apr</span>
            </div>
            {/* View toggle */}
            <div style={{ height: 30, borderRadius: 8, border: `1px solid ${C.ghost}`, display: 'flex', overflow: 'hidden' }}>
              {['Grid', 'Timeline'].map((v, i) => (
                <div key={v} style={{ padding: '0 12px', display: 'flex', alignItems: 'center', fontSize: 11, background: i === 0 ? C.primary : 'transparent', color: i === 0 ? 'white' : C.muted, cursor: 'pointer', borderRight: i === 0 ? 'none' : 'none' }}>{v}</div>
              ))}
            </div>
          </div>
          {/* Route filter tabs */}
          <div style={{ display: 'flex', gap: 4 }}>
            {[
              { label: 'All Routes', count: 11, active: true },
              { label: 'RUH → DXB', count: 5, signal: 'mixed' },
              { label: 'RUH → BOM', count: 3, signal: 'critical' },
              { label: 'RUH → CAI', count: 3, signal: 'healthy' },
            ].map(({ label, count, active, signal }) => (
              <div key={label} style={{
                padding: '5px 12px', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
                background: active ? C.primary : C.section, border: `1px solid ${active ? C.primary : C.ghost}`,
                color: active ? 'white' : C.ink, fontSize: 11, fontWeight: active ? 600 : 400,
              }}>
                {signal === 'critical' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.crit, display: 'inline-block' }} />}
                {signal === 'healthy' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.pos, display: 'inline-block' }} />}
                {label}
                <span style={{ fontSize: 10, background: active ? 'rgba(255,255,255,0.2)' : C.ghost, borderRadius: 10, padding: '1px 6px', color: active ? 'white' : C.muted }}>{count}</span>
              </div>
            ))}
          </div>
          <ZoneLabel text="Portfolio + Date Range + Route Tabs" top={-18} left={0} color={C.blue} />
        </div>

        {/* ── KPI Strip ── */}
        <div style={{
          background: C.section, borderBottom: `1px solid ${C.ghost}`,
          display: 'flex', padding: '10px 20px', gap: 0, flexShrink: 0, position: 'relative',
        }}>
          {[
            { label: 'Total Flights', value: '11', sub: 'next 14 days', color: C.ink },
            { label: 'Critical', value: '5', sub: 'need action', color: C.crit },
            { label: 'At Risk', value: '3', sub: 'monitor', color: C.cau },
            { label: 'Avg Load Factor', value: '68.2%', sub: '−3.1 pt vs LY', color: C.ink },
            { label: 'Portfolio Revenue', value: '$430.5K', sub: '+1.8% vs LY', color: C.ink },
            { label: 'Open Alerts', value: '12', sub: '3 urgent', color: C.crit },
            { label: 'Forecast Gap', value: '−187 pax', sub: 'across portfolio', color: C.crit },
          ].map(({ label, value, sub, color }, i) => (
            <div key={label} style={{
              flex: 1, padding: '4px 16px', borderRight: i < 6 ? `1px solid ${C.ghost}` : 'none',
            }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.muted }}>{label}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color, fontFamily: 'Manrope, Inter, Arial, sans-serif', letterSpacing: '-0.02em', marginTop: 2 }}>{value}</div>
              <div style={{ fontSize: 10, color: C.muted, marginTop: 1 }}>{sub}</div>
            </div>
          ))}
          <ZoneLabel text="Portfolio KPI Strip" top={-18} left={0} color={C.secondaryBright} />
        </div>

        {/* ── Flight Grid ── */}
        <div style={{ flex: 1, overflow: 'auto', padding: '16px 20px', position: 'relative' }}>

          {/* Column header */}
          <div style={{
            display: 'flex', alignItems: 'center',
            background: C.primaryDeep, borderRadius: '10px 10px 0 0',
            padding: '8px 12px', position: 'sticky', top: 0, zIndex: 10,
          }}>
            {colHdr('', '', 26)}
            {colHdr('Flight', '', 52)}
            {colHdr('Route', '', 88)}
            {colHdr('Date', 'DoW', 80)}
            {colHdr('DTO', 'Days out', 40)}
            {colHdr('Bkd/Cap', '', 68)}
            {colHdr('LF', 'vs LY', 66)}
            {colHdr('Revenue', 'vs LY', 74)}
            {colHdr('Yield', 'vs LY', 56)}
            {colHdr('Own Fare', '', 58)}
            {colHdr('Comp Fare', 'Δ pos', 68)}
            {colHdr('Fcst', 'Gap', 56)}
            {colHdr('7d Pickup', '', 62)}
            {colHdr('Alerts', '', 44)}
            {colHdr('', '', 60)}
          </div>

          {/* Route groups */}
          {routes.map((group, gi) => (
            <div key={group.route} style={{ marginBottom: 12 }}>
              {/* Group header */}
              <div style={{
                background: C.section, borderLeft: `3px solid ${C.primaryCont}`,
                padding: '5px 12px', display: 'flex', alignItems: 'center', gap: 8,
                borderTop: `1px solid ${C.ghost}`,
              }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2.5"><path d="m6 9 6 6 6-6"/></svg>
                <span style={{ fontSize: 11, fontWeight: 700, color: C.primary, letterSpacing: '0.06em' }}>{group.route}</span>
                <span style={{ fontSize: 10, color: C.muted }}>· {group.rows.length} departures</span>
                <div style={{ flex: 1 }} />
                {group.rows.some(r => r.signal === 'critical') && <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', color: C.crit, background: C.critLight, padding: '2px 7px', borderRadius: 4 }}>CRITICAL</span>}
              </div>

              {/* Rows */}
              {group.rows.map((row, ri) => {
                const sig = row.signal === 'critical' ? C.crit : row.signal === 'caution' ? C.cau : C.pos;
                const sigBg = row.signal === 'critical' ? '#FFFAFA' : row.signal === 'caution' ? '#FFFDF7' : 'white';
                return (
                  <div key={ri} style={{
                    display: 'flex', alignItems: 'center',
                    background: sigBg,
                    borderBottom: `1px solid ${C.ghost}`,
                    padding: '7px 12px',
                    borderLeft: `3px solid ${sig}`,
                    cursor: 'pointer',
                    transition: 'background 0.15s',
                  }}>
                    <Cell w={26} v={<Dot signal={row.signal} />} />
                    <Cell w={52} v={row.fn} bold color={C.primary} />
                    <Cell w={88} v={<span style={{ fontSize: 10, color: C.muted }}>{group.route}</span>} />
                    <Cell w={80} v={<span>{row.date} <span style={{ color: C.muted, fontSize: 10 }}>{row.dow}</span></span>} />
                    <Cell w={40} v={row.dto} dim />
                    <Cell w={68} v={row.bkd} />
                    <Cell w={66} v={<span>{row.lf} <span style={{ color: dColor(row.dlf), fontSize: 10 }}>{row.dlf}</span></span>} />
                    <Cell w={74} v={<span>{row.rev} <span style={{ color: dColor(row.drev), fontSize: 10 }}>{row.drev}</span></span>} />
                    <Cell w={56} v={row.ownF} />
                    <Cell w={58} v={row.ownF} />
                    <Cell w={68} v={<span>{row.cmpF} <span style={{ color: parseFloat(row.cmpF.replace('$','')) < parseFloat(row.ownF.replace('$','')) ? C.crit : C.pos, fontSize: 10 }}>{'↓'}</span></span>} />
                    <Cell w={56} v={<span>{row.fcst} <span style={{ color: dColor(row.gap), fontSize: 10 }}>{row.gap}</span></span>} />
                    <Cell w={62} v={<span style={{ color: dColor(row.p7d) }}>{row.p7d} pax</span>} />
                    <Cell w={44} v={row.alerts > 0 ? <span style={{ fontSize: 10, fontWeight: 700, color: C.crit, background: C.critLight, padding: '2px 6px', borderRadius: 10 }}>{row.alerts}</span> : <span style={{ color: C.muted, fontSize: 10 }}>—</span>} />
                    <Cell w={60} v={
                      <div style={{ padding: '4px 10px', borderRadius: 6, background: C.primary, color: 'white', fontSize: 10, fontWeight: 600, textAlign: 'center', cursor: 'pointer' }}>
                        Review →
                      </div>
                    } />
                  </div>
                );
              })}
            </div>
          ))}

          {/* Zone annotation */}
          <Note text="← Click any row to open Detail Panel" style={{ bottom: 24, right: 24 }} />
          <Note text="Grouped by route. Each row = one departure date." style={{ top: -16, left: 0 }} />
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SKETCH 2 — Workbench + Detail Panel Open
// ══════════════════════════════════════════════════════════════════════════════
function SketchDetail() {
  const [auValues, setAuValues] = useState({ Y:10, B:15, M:25, H:30, Q:35, V:28, W:22, S:9 });
  const [modified, setModified] = useState({});
  const [applied, setApplied] = useState(false);
  const [detailTab, setDetailTab] = useState('inventory');

  const invClasses = [
    { cls:'Y', fare:1162, bkd:9 }, { cls:'B', fare:974, bkd:13 },
    { cls:'M', fare:804, bkd:21 }, { cls:'H', fare:702, bkd:25 },
    { cls:'Q', fare:638, bkd:31 }, { cls:'V', fare:574, bkd:23 },
    { cls:'W', fare:524, bkd:17 }, { cls:'S', fare:449, bkd:7 },
  ];

  const adjust = (cls, delta) => {
    const cur = auValues[cls];
    const inv = invClasses.find(i => i.cls === cls);
    const newVal = Math.max(inv.bkd, Math.min(99, cur + delta));
    setAuValues(prev => ({ ...prev, [cls]: newVal }));
    setModified(prev => ({ ...prev, [cls]: true }));
    setApplied(false);
  };

  const hasChanges = Object.keys(modified).length > 0;

  return (
    <div style={{ fontFamily: 'Inter, Arial, sans-serif', background: C.canvas, minHeight: '100vh', display: 'flex' }}>

      {/* ── Sidebar (condensed) ── */}
      <div style={{ width: 56, background: C.primaryDeep, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 16, gap: 4 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: C.primaryCont, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, background: C.secondaryBright }} />
        </div>
        {['⌂','⊞','△','∿','◉','☰'].map((icon, i) => (
          <div key={i} style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: i === 1 ? C.primaryCont : 'transparent', color: i === 1 ? C.secondaryBright : C.primarySoft, fontSize: 16 }}>{icon}</div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ width: 30, height: 30, borderRadius: '50%', background: C.primaryCont, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: C.primarySoft, fontWeight: 700 }}>AR</div>
      </div>

      {/* ── Main ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* Top bar */}
        <div style={{ height: 48, background: C.card, borderBottom: `1px solid ${C.ghost}`, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 12, flexShrink: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: C.primary, fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>MERIDIAN</div>
          <div style={{ width: 1, height: 20, background: C.ghost }} />
          <div style={{ fontSize: 12, color: C.muted }}>Workbench</div>
          <span style={{ fontSize: 12, color: C.ghost }}>›</span>
          <div style={{ fontSize: 12, color: C.primary, fontWeight: 600 }}>SV103 · RUH → DXB · 04 Apr</div>
          <div style={{ flex: 1 }} />
          <div style={{ height: 28, width: 160, borderRadius: 8, border: `1px solid ${C.ghost}`, background: C.canvas, display: 'flex', alignItems: 'center', padding: '0 10px', gap: 6 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <span style={{ fontSize: 11, color: C.muted }}>Search…</span>
          </div>
        </div>

        {/* Content area with split */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>

          {/* ── Condensed Grid (left 55%) ── */}
          <div style={{ width: '54%', overflow: 'auto', borderRight: `2px solid ${C.ghost}`, flexShrink: 0 }}>
            {/* Mini filter bar */}
            <div style={{ padding: '10px 16px', borderBottom: `1px solid ${C.ghost}`, display: 'flex', gap: 6, alignItems: 'center', background: C.card }}>
              {['All Routes','RUH → DXB','RUH → BOM','RUH → CAI'].map((r, i) => (
                <div key={r} style={{ padding: '4px 10px', borderRadius: 6, fontSize: 10, fontWeight: i === 0 ? 600 : 400, background: i === 0 ? C.primary : C.section, color: i === 0 ? 'white' : C.ink, border: `1px solid ${i === 0 ? C.primary : C.ghost}` }}>{r}</div>
              ))}
              <div style={{ flex: 1 }} />
              <div style={{ fontSize: 10, color: C.muted }}>01–14 Apr</div>
            </div>

            {/* Compact column header */}
            <div style={{ display: 'flex', background: C.primaryDeep, padding: '6px 12px' }}>
              {[['', 22],['Flight', 48],['Date', 68],['LF / ΔLY', 72],['Rev / Δ%', 68],['Fare vs Comp', 80],['Fcst Gap', 56],['Sig', 32]].map(([lbl, w]) => (
                <div key={lbl} style={{ width: w, flexShrink: 0, fontSize: 8, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.primarySoft, padding: '0 4px' }}>{lbl}</div>
              ))}
            </div>

            {/* Rows with one highlighted */}
            {[
              { fn:'SV101', date:'01 Apr', lf:'96.6%', dlf:'+3.2pt', rev:'$52.4K', drev:'+8.1%', fare:'$649', cmp:'$599', gap:'+6', signal:'healthy', active:false },
              { fn:'SV101', date:'03 Apr', lf:'81.6%', dlf:'+2.3pt', rev:'$42.8K', drev:'+4.2%', fare:'$449', cmp:'$419', gap:'−16', signal:'caution', active:false },
              { fn:'SV103', date:'04 Apr', lf:'56.3%', dlf:'−8.4pt', rev:'$28.9K', drev:'−11.2%',fare:'$349', cmp:'$299', gap:'−32', signal:'critical', active:true },
              { fn:'SV101', date:'06 Apr', lf:'50.6%', dlf:'−5.1pt', rev:'$24.2K', drev:'−7.8%', fare:'$299', cmp:'$279', gap:'−57', signal:'critical', active:false },
              { fn:'SV201', date:'02 Apr', lf:'77.3%', dlf:'−1.2pt', rev:'$68.4K', drev:'+2.1%', fare:'$529', cmp:'$479', gap:'−22', signal:'caution', active:false },
              { fn:'SV201', date:'05 Apr', lf:'55.5%', dlf:'−12.3pt',rev:'$48.2K', drev:'−14.1%',fare:'$429', cmp:'$399', gap:'−58', signal:'critical', active:false },
              { fn:'SV301', date:'01 Apr', lf:'96.3%', dlf:'+5.4pt', rev:'$44.2K', drev:'+12.3%',fare:'$449', cmp:'$499', gap:'+7', signal:'healthy', active:false },
            ].map((row, i) => {
              const sig = row.signal === 'critical' ? C.crit : row.signal === 'caution' ? C.cau : C.pos;
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', padding: '6px 12px',
                  background: row.active ? '#EEF3F9' : (i % 2 === 0 ? 'white' : C.canvas),
                  borderBottom: `1px solid ${C.ghost}`,
                  borderLeft: `3px solid ${sig}`,
                  outline: row.active ? `2px solid ${C.primary}` : 'none',
                  outlineOffset: -2,
                }}>
                  <div style={{ width: 22, flexShrink: 0 }}><Dot signal={row.signal} /></div>
                  <div style={{ width: 48, flexShrink: 0, fontSize: 11, fontWeight: 600, color: row.active ? C.primary : C.ink, padding: '0 4px' }}>{row.fn}</div>
                  <div style={{ width: 68, flexShrink: 0, fontSize: 11, color: C.ink, padding: '0 4px' }}>{row.date}</div>
                  <div style={{ width: 72, flexShrink: 0, fontSize: 11, padding: '0 4px' }}>{row.lf} <span style={{ fontSize: 10, color: row.dlf.startsWith('+') ? C.pos : C.crit }}>{row.dlf}</span></div>
                  <div style={{ width: 68, flexShrink: 0, fontSize: 11, padding: '0 4px' }}>{row.rev} <span style={{ fontSize: 10, color: row.drev.startsWith('+') ? C.pos : C.crit }}>{row.drev}</span></div>
                  <div style={{ width: 80, flexShrink: 0, fontSize: 11, padding: '0 4px' }}>{row.fare} <span style={{ fontSize: 10, color: C.crit }}>{row.cmp} ↓</span></div>
                  <div style={{ width: 56, flexShrink: 0, fontSize: 11, padding: '0 4px', color: row.gap.startsWith('+') ? C.pos : C.crit }}>{row.gap}</div>
                  <div style={{ width: 32, flexShrink: 0 }}>
                    {row.active
                      ? <div style={{ width: 8, height: 8, borderRadius: 2, background: C.primary }} />
                      : <Dot signal={row.signal} />
                    }
                  </div>
                </div>
              );
            })}

            {/* Annotation */}
            <div style={{ padding: 12, fontSize: 10, color: C.muted, fontStyle: 'italic', textAlign: 'center' }}>
              Row SV103 · 04 Apr selected — Detail Panel open →
            </div>
          </div>

          {/* ── Detail Panel (right 45%) ── */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: C.card, position: 'relative' }}>

            {/* Panel header */}
            <div style={{
              background: `linear-gradient(135deg, ${C.primaryCont} 0%, ${C.primaryDeep} 100%)`,
              padding: '16px 20px', color: 'white', flexShrink: 0,
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.primarySoft, marginBottom: 4 }}>Flight Detail</div>
                  <div style={{ fontSize: 20, fontWeight: 700, fontFamily: 'Manrope, Inter, Arial, sans-serif', letterSpacing: '-0.02em' }}>SV103 · RUH → DXB</div>
                  <div style={{ fontSize: 12, color: C.primarySoft, marginTop: 3 }}>04 Apr 2026 (Sat) · 14:15 → 16:30 · 174 seats · B738</div>
                </div>
                <div style={{ padding: '5px 10px', borderRadius: 6, background: C.critLight, fontSize: 10, fontWeight: 700, color: C.crit, letterSpacing: '0.1em' }}>CRITICAL</div>
                <div style={{ width: 28, height: 28, borderRadius: 6, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white', fontSize: 16 }}>×</div>
              </div>
              {/* Mini KPIs */}
              <div style={{ display: 'flex', gap: 0, marginTop: 14, background: 'rgba(255,255,255,0.07)', borderRadius: 10, padding: '10px 0' }}>
                {[
                  { l: 'Load Factor', v: '56.3%', d: '−8.4 pt vs LY' },
                  { l: 'Revenue', v: '$28.9K', d: '−11.2% vs LY' },
                  { l: 'Forecast Gap', v: '−32 pax', d: 'behind forecast' },
                  { l: '7d Pickup', v: '−18 pax', d: 'below pace' },
                ].map(({ l, v, d }, i) => (
                  <div key={l} style={{ flex: 1, padding: '0 14px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.12)' : 'none' }}>
                    <div style={{ fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.primarySoft }}>{l}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Manrope, Inter, Arial, sans-serif', marginTop: 2, color: 'white' }}>{v}</div>
                    <div style={{ fontSize: 10, color: 'rgba(195,208,224,0.7)', marginTop: 1 }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detail tabs */}
            <div style={{ display: 'flex', borderBottom: `1px solid ${C.ghost}`, background: C.card, flexShrink: 0 }}>
              {['inventory', 'performance', 'market', 'forecast'].map(tab => (
                <div key={tab} onClick={() => setDetailTab(tab)} style={{
                  padding: '10px 16px', fontSize: 11, fontWeight: detailTab === tab ? 600 : 400,
                  color: detailTab === tab ? C.primary : C.muted,
                  borderBottom: detailTab === tab ? `2px solid ${C.primary}` : '2px solid transparent',
                  cursor: 'pointer', textTransform: 'capitalize', letterSpacing: '0.04em',
                }}>{tab === 'inventory' ? 'Inventory & Auth' : tab.charAt(0).toUpperCase() + tab.slice(1)}</div>
              ))}
            </div>

            {/* Tab content */}
            <div style={{ flex: 1, overflow: 'auto', padding: '16px 20px' }}>
              {detailTab === 'inventory' && (
                <div>
                  {/* Context note */}
                  <div style={{ background: C.critLight, border: `1px solid ${C.crit}33`, borderRadius: 8, padding: '10px 14px', marginBottom: 14, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.crit} strokeWidth="2" style={{ flexShrink: 0, marginTop: 1 }}><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                    <div style={{ fontSize: 11, color: C.crit, lineHeight: 1.5 }}>
                      Competitor pricing is <strong>$50 below</strong> your lowest fare. Consider opening lower classes or adjusting authorization to close the demand gap of <strong>−32 pax</strong>.
                    </div>
                  </div>

                  {/* Inventory table header */}
                  <div style={{ display: 'flex', padding: '6px 10px', background: C.section, borderRadius: '8px 8px 0 0', marginBottom: 0 }}>
                    {[['Class', 44],['Auth (AU)', 80],['Booked', 64],['Avail', 50],['Fill', 80],['Fare', 56],['', 80]].map(([lbl, w]) => (
                      <div key={lbl} style={{ width: w, flexShrink: 0, fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.muted }}>{lbl}</div>
                    ))}
                  </div>

                  {/* Inventory rows */}
                  {invClasses.map(({ cls, fare, bkd }) => {
                    const au = auValues[cls];
                    const avail = au - bkd;
                    const fill = Math.round((bkd / au) * 100);
                    const isModified = modified[cls];
                    return (
                      <div key={cls} style={{
                        display: 'flex', alignItems: 'center', padding: '8px 10px',
                        background: isModified ? '#F0F5FF' : 'white',
                        borderBottom: `1px solid ${C.ghost}`,
                        borderLeft: isModified ? `3px solid ${C.blue}` : '3px solid transparent',
                      }}>
                        {/* Class */}
                        <div style={{ width: 44, flexShrink: 0 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: C.primary, fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>{cls}</span>
                        </div>
                        {/* AU control */}
                        <div style={{ width: 80, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
                          <button onClick={() => adjust(cls, -1)} style={{ width: 22, height: 22, borderRadius: 5, border: `1px solid ${C.ghost}`, background: C.section, cursor: 'pointer', fontSize: 14, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                          <span style={{ width: 28, textAlign: 'center', fontSize: 12, fontWeight: 600, color: isModified ? C.blue : C.ink }}>{au}</span>
                          <button onClick={() => adjust(cls, +1)} style={{ width: 22, height: 22, borderRadius: 5, border: `1px solid ${C.ghost}`, background: C.section, cursor: 'pointer', fontSize: 14, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                        </div>
                        {/* Booked */}
                        <div style={{ width: 64, flexShrink: 0, fontSize: 12, color: C.ink }}>{bkd}</div>
                        {/* Available */}
                        <div style={{ width: 50, flexShrink: 0, fontSize: 12, color: avail < 3 ? C.crit : avail < 8 ? C.cau : C.pos, fontWeight: 600 }}>{avail}</div>
                        {/* Fill bar */}
                        <div style={{ width: 80, flexShrink: 0 }}>
                          <div style={{ height: 6, background: C.section, borderRadius: 3, overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${Math.min(fill, 100)}%`, background: fill > 85 ? C.crit : fill > 65 ? C.cau : C.pos, borderRadius: 3 }} />
                          </div>
                          <div style={{ fontSize: 9, color: C.muted, marginTop: 2 }}>{fill}%</div>
                        </div>
                        {/* Fare */}
                        <div style={{ width: 56, flexShrink: 0, fontSize: 11, color: C.muted }}>${fare}</div>
                        {/* Modified tag */}
                        <div style={{ width: 80, flexShrink: 0 }}>
                          {isModified && <span style={{ fontSize: 9, fontWeight: 700, color: C.blue, background: '#E8F0FE', padding: '2px 7px', borderRadius: 10, letterSpacing: '0.08em' }}>Modified</span>}
                        </div>
                      </div>
                    );
                  })}

                  {/* Action row */}
                  <div style={{ marginTop: 16, display: 'flex', gap: 8, alignItems: 'center' }}>
                    {applied
                      ? <div style={{ padding: '10px 20px', borderRadius: 8, background: C.posLight, color: C.pos, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.pos} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                          Changes Applied
                        </div>
                      : <button
                          onClick={() => { if (hasChanges) { setApplied(true); setModified({}); } }}
                          style={{
                            padding: '10px 20px', borderRadius: 8, border: 'none', cursor: hasChanges ? 'pointer' : 'not-allowed',
                            background: hasChanges ? C.secondary : C.ghost,
                            color: hasChanges ? 'white' : C.muted, fontSize: 12, fontWeight: 600,
                            boxShadow: hasChanges ? `0 6px 16px ${C.secondary}44` : 'none',
                          }}>
                          Apply Changes
                        </button>
                    }
                    <button style={{ padding: '10px 16px', borderRadius: 8, border: `1px solid ${C.ghost}`, background: 'white', color: C.ink, fontSize: 12, cursor: 'pointer' }}>
                      Propose Override
                    </button>
                    <div style={{ flex: 1 }} />
                    <div style={{ fontSize: 10, color: C.muted }}>Changes logged · Audit trail →</div>
                  </div>
                </div>
              )}

              {detailTab === 'performance' && (
                <div>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 12 }}>Booking curve vs forecast + historical pace</div>
                  {/* Simple bar chart placeholder */}
                  <div style={{ background: C.section, borderRadius: 10, padding: 16, marginBottom: 12 }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: C.ink, marginBottom: 10 }}>Booking Pace — Days to Departure</div>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 80 }}>
                      {[60,72,75,65,58,52,48,42,38,32,28,24,20,16].map((v, i) => (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                          <div style={{ width: '100%', height: v, background: C.primaryCont, borderRadius: '3px 3px 0 0', opacity: 0.7 }} />
                          <div style={{ width: '100%', height: Math.round(v * 0.75), background: C.secondaryBright, borderRadius: '3px 3px 0 0', marginTop: -v, opacity: 0.6 }} />
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 9, color: C.muted }}>
                      <span>D−90</span><span>D−60</span><span>D−30</span><span>D−14</span><span>Today</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <div style={{ flex: 1, background: C.section, borderRadius: 8, padding: 12 }}>
                      <div style={{ fontSize: 10, color: C.muted, marginBottom: 4 }}>vs Last Year (same flight)</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: C.crit, fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>−8.4 pt LF</div>
                    </div>
                    <div style={{ flex: 1, background: C.section, borderRadius: 8, padding: 12 }}>
                      <div style={{ fontSize: 10, color: C.muted, marginBottom: 4 }}>vs Same DOW (rolling 4wk)</div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: C.cau, fontFamily: 'Manrope, Inter, Arial, sans-serif' }}>−5.1 pt LF</div>
                    </div>
                  </div>
                </div>
              )}

              {detailTab === 'market' && (
                <div>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 12 }}>Competitor pricing and capacity context</div>
                  {[
                    { airline: 'Competitor A', fare: '$299', avail: 'Y9', diff: '−$50', trend: '↓ dropping' },
                    { airline: 'Competitor B', fare: '$319', avail: 'Y7', diff: '−$30', trend: '→ stable' },
                    { airline: 'Own (SV103)', fare: '$349', avail: 'W4', diff: '—', trend: '→ stable', own: true },
                  ].map(r => (
                    <div key={r.airline} style={{ display: 'flex', alignItems: 'center', padding: '10px 12px', background: r.own ? C.section : 'white', borderRadius: 8, marginBottom: 6, border: `1px solid ${r.own ? C.ghost : C.ghost}`, borderLeft: `3px solid ${r.own ? C.primary : C.ghost}` }}>
                      <div style={{ flex: 1, fontSize: 12, fontWeight: r.own ? 600 : 400, color: r.own ? C.primary : C.ink }}>{r.airline}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, width: 60 }}>{r.fare}</div>
                      <div style={{ fontSize: 11, color: C.muted, width: 48 }}>{r.avail}</div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: r.diff.startsWith('−') ? C.crit : C.muted, width: 48 }}>{r.diff}</div>
                      <div style={{ fontSize: 10, color: C.muted }}>{r.trend}</div>
                    </div>
                  ))}
                </div>
              )}

              {detailTab === 'forecast' && (
                <div>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 12 }}>Model forecast vs current bookings</div>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                    {[{ l: 'Model Forecast', v: '130 pax', c: C.ink }, { l: 'Currently Booked', v: '98 pax', c: C.ink }, { l: 'Gap', v: '−32 pax', c: C.crit }].map(x => (
                      <div key={x.l} style={{ flex: 1, background: C.section, borderRadius: 8, padding: '12px 14px' }}>
                        <div style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.14em', color: C.muted }}>{x.l}</div>
                        <div style={{ fontSize: 22, fontWeight: 700, color: x.c, fontFamily: 'Manrope, Inter, Arial, sans-serif', marginTop: 4 }}>{x.v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: C.section, borderRadius: 8, padding: 12, fontSize: 11, color: C.muted, lineHeight: 1.6 }}>
                    Model confidence: <strong style={{ color: C.ink }}>Medium</strong> · Last updated: 06:30 UTC · Based on 28-day demand signal with Easter event adjustment applied.
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <button style={{ padding: '9px 16px', borderRadius: 8, border: `1px solid ${C.ghost}`, background: 'white', fontSize: 11, cursor: 'pointer', color: C.ink }}>
                      Adjust Forecast Input →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Zone label for detail panel */}
            <div style={{ position: 'absolute', top: -1, left: 0, fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.blue, background: `${C.blue}22`, padding: '3px 10px', borderRadius: '0 0 6px 0' }}>
              Detail Panel
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ROOT EXPORT — Sketch switcher
// ══════════════════════════════════════════════════════════════════════════════
export default function MeridianWorkbenchSketch() {
  const [view, setView] = useState('grid');

  return (
    <div style={{ fontFamily: 'Inter, Arial, sans-serif' }}>
      {/* Sketch selector bar */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: C.primaryDeep, padding: '8px 20px',
        display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', color: C.primarySoft, textTransform: 'uppercase' }}>Meridian Workbench — Wireframe Sketches</div>
        <div style={{ flex: 1 }} />
        {[
          { key: 'grid', label: 'Sketch 1 — Grid View (no selection)' },
          { key: 'detail', label: 'Sketch 2 — With Detail Panel open' },
        ].map(({ key, label }) => (
          <button key={key} onClick={() => setView(key)} style={{
            padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer',
            background: view === key ? C.secondaryBright : 'rgba(255,255,255,0.08)',
            color: view === key ? 'white' : C.primarySoft,
            fontSize: 11, fontWeight: view === key ? 600 : 400,
          }}>{label}</button>
        ))}
      </div>

      {/* Sketch content */}
      <div style={{ paddingTop: 40 }}>
        {view === 'grid' ? <SketchGrid /> : <SketchDetail />}
      </div>
    </div>
  );
}
