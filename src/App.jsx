import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ScatterChart, Scatter, ZAxis, CartesianGrid, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from "recharts";

const TRADITIONS = {
  confucian: {
    label: "Confucian",
    color: "#E63946",
    accent: "#FF6B6B",
    icon: "儒",
    desc: "Filial piety, meritocratic education, long-term orientation, high savings rates",
    thesis: "Weber argued Confucianism couldn't generate capitalism. The Four Tigers proved him spectacularly wrong. Confucian values of discipline, education, and collective sacrifice fueled the fastest wealth creation in human history.",
    countries: [
      { name: "South Korea", code: "KR", index: "KOSPI", ret2025: 76, ret5y: 12.5, ret10y: 9.2, mktcap: 1.8, savings: 35, pe: 12.8 },
      { name: "Taiwan", code: "TW", index: "TAIEX", ret2025: 26, ret5y: 14.2, ret10y: 11.5, mktcap: 2.1, savings: 33, pe: 16.5 },
      { name: "Japan", code: "JP", index: "Nikkei 225", ret2025: 26, ret5y: 12.9, ret10y: 9.8, mktcap: 6.3, savings: 28, pe: 16.3 },
      { name: "China", code: "CN", index: "CSI 300", ret2025: 18, ret5y: -3.2, ret10y: 1.5, mktcap: 10.2, savings: 45, pe: 13.1 },
      { name: "Singapore", code: "SG", index: "STI", ret2025: 25, ret5y: 8.1, ret10y: 5.4, mktcap: 0.7, savings: 50, pe: 11.2 },
      { name: "Vietnam", code: "VN", index: "VN-Index", ret2025: 41, ret5y: 6.8, ret10y: 8.1, mktcap: 0.2, savings: 29, pe: 14.0 },
    ]
  },
  protestant: {
    label: "Protestant",
    color: "#457B9D",
    accent: "#A8DADC",
    icon: "✟",
    desc: "Weber's 'Protestant Ethic': individualism, calling, worldly asceticism, rule of law",
    thesis: "Weber's original thesis: Calvinist predestination anxiety + 'worldly asceticism' birthed rational capitalism. Protestant nations built the deepest, most liquid capital markets on Earth — and dominated returns for 15 straight years.",
    countries: [
      { name: "United States", code: "US", index: "S&P 500", ret2025: 16.4, ret5y: 12.8, ret10y: 13.8, mktcap: 50.5, savings: 17, pe: 22.5 },
      { name: "United Kingdom", code: "GB", index: "FTSE 100", ret2025: 21.5, ret5y: 6.2, ret10y: 5.1, mktcap: 3.5, savings: 14, pe: 14.2 },
      { name: "Germany", code: "DE", index: "DAX", ret2025: 23, ret5y: 9.8, ret10y: 7.6, mktcap: 2.4, savings: 27, pe: 13.8 },
      { name: "Netherlands", code: "NL", index: "AEX", ret2025: 20, ret5y: 11.3, ret10y: 9.4, mktcap: 1.1, savings: 30, pe: 15.6 },
      { name: "Switzerland", code: "CH", index: "SMI", ret2025: 15, ret5y: 8.5, ret10y: 7.2, mktcap: 1.9, savings: 34, pe: 18.5 },
      { name: "Sweden", code: "SE", index: "OMX 30", ret2025: 18, ret5y: 10.1, ret10y: 8.9, mktcap: 0.9, savings: 30, pe: 16.2 },
    ]
  },
  catholic: {
    label: "Catholic",
    color: "#F4A261",
    accent: "#E9C46A",
    icon: "☦",
    desc: "Communal solidarity, institutional hierarchy, suspicion of usury, family enterprise",
    thesis: "Historically the 'laggards' in Weber's framework — yet Catholic Europe staged one of the greatest stock market comebacks in 2025. Spain (+49%), Poland (+47%), Italy (+32%). The Philippines (-7.3%) remains the exception, weighed down by weak governance and capital flight.",
    countries: [
      { name: "Spain", code: "ES", index: "IBEX 35", ret2025: 49, ret5y: 11.4, ret10y: 5.8, mktcap: 0.8, savings: 22, pe: 13.1 },
      { name: "Italy", code: "IT", index: "FTSE MIB", ret2025: 32, ret5y: 12.6, ret10y: 6.2, mktcap: 0.7, savings: 20, pe: 10.5 },
      { name: "France", code: "FR", index: "CAC 40", ret2025: 10, ret5y: 9.2, ret10y: 7.8, mktcap: 3.0, savings: 23, pe: 14.8 },
      { name: "Brazil", code: "BR", index: "Bovespa", ret2025: 15, ret5y: 8.5, ret10y: 12.1, mktcap: 0.8, savings: 15, pe: 8.2 },
      { name: "Philippines", code: "PH", index: "PSEi", ret2025: -7.3, ret5y: -1.8, ret10y: 1.2, mktcap: 0.2, savings: 9, pe: 12.5 },
      { name: "Mexico", code: "MX", index: "IPC", ret2025: 30, ret5y: 7.2, ret10y: 5.8, mktcap: 0.4, savings: 22, pe: 11.8 },
      { name: "Poland", code: "PL", index: "WIG", ret2025: 47, ret5y: 13.1, ret10y: 6.5, mktcap: 0.3, savings: 19, pe: 10.8 },
    ]
  },
  islamic: {
    label: "Islamic",
    color: "#2A9D8F",
    accent: "#76C7B7",
    icon: "☪",
    desc: "Prohibition of riba (interest), profit-sharing (mudarabah), asset-backed finance",
    thesis: "Islamic finance prohibits interest — yet Shariah-compliant markets have grown to $4T+. Saudi Arabia's Tadawul opened to foreign investors in 2015 and the Gulf states are racing to diversify beyond oil, creating entirely new asset classes.",
    countries: [
      { name: "Saudi Arabia", code: "SA", index: "Tadawul", ret2025: -8, ret5y: 5.4, ret10y: 4.2, mktcap: 2.8, savings: 28, pe: 18.5 },
      { name: "UAE", code: "AE", index: "ADX", ret2025: 8, ret5y: 9.8, ret10y: 6.5, mktcap: 0.8, savings: 32, pe: 14.2 },
      { name: "Turkey", code: "TR", index: "BIST 100", ret2025: 1, ret5y: 15.2, ret10y: 8.5, mktcap: 0.3, savings: 25, pe: 7.8 },
      { name: "Indonesia", code: "ID", index: "JCI", ret2025: 12, ret5y: 4.2, ret10y: 5.8, mktcap: 0.5, savings: 31, pe: 13.5 },
      { name: "Malaysia", code: "MY", index: "KLCI", ret2025: 14, ret5y: 3.5, ret10y: 2.8, mktcap: 0.4, savings: 29, pe: 15.2 },
    ]
  },
  hindu: {
    label: "Hindu",
    color: "#E76F51",
    accent: "#F4A261",
    icon: "ॐ",
    desc: "Dharmic duty, cyclical time, merchant caste traditions (Vaishya), jugaad innovation",
    thesis: "India is the only major Hindu-majority market and arguably the best structural story in global equities. Low export dependence made it resilient to tariff shocks. Goldman sees 9% earnings growth through 2035.",
    countries: [
      { name: "India", code: "IN", index: "Nifty 50", ret2025: 10.5, ret5y: 13.3, ret10y: 12.6, mktcap: 4.5, savings: 30, pe: 21.5 },
    ]
  },
  orthodox: {
    label: "Orthodox",
    color: "#9B5DE5",
    accent: "#C77DFF",
    icon: "☦",
    desc: "Communal tradition, state-church nexus, post-Soviet market transitions",
    thesis: "Greece's Orthodox markets staged the comeback of the decade — up 44% in 2025 after a decade-long debt crisis. Russia remains uninvestable post-sanctions, splitting the Orthodox financial world in two.",
    countries: [
      { name: "Greece", code: "GR", index: "ATHEX", ret2025: 44, ret5y: 18.2, ret10y: 3.5, mktcap: 0.1, savings: 11, pe: 9.8 },
      { name: "Russia", code: "RU", index: "MOEX", ret2025: 0, ret5y: -5.0, ret10y: 2.1, mktcap: 0.6, savings: 26, pe: 5.2 },
    ]
  },
  jewish: {
    label: "Jewish",
    color: "#3A86FF",
    accent: "#8BB8FF",
    icon: "✡",
    desc: "Talmudic contract law, risk-sharing partnerships (heter iska), education culture, startup nation ethos",
    thesis: "The only Jewish-majority state is also one of 2025's top performers. The TA-35 soared 52% despite the ongoing war — driven by defense stocks, bank earnings, and the elimination of the Iranian overhang. Foreign investors poured $2.4B into TASE in 2025. Weber's framework never addressed Judaism's unique commercial traditions.",
    countries: [
      { name: "Israel", code: "IL", index: "TA-35", ret2025: 52, ret5y: 19.5, ret10y: 10.8, mktcap: 0.35, savings: 24, pe: 18.7 },
    ]
  }
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{
      background: "rgba(15,12,10,0.95)", border: "1px solid rgba(255,255,255,0.12)",
      padding: "12px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: 13,
      color: "#E8E0D6", borderRadius: 4, maxWidth: 220, lineHeight: 1.5,
      backdropFilter: "blur(12px)"
    }}>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, fontWeight: 600, marginBottom: 6, color: "#fff" }}>{d.name}</div>
      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, marginBottom: 8 }}>{d.index}</div>
      {d.ret2025 !== undefined && <div>2025 Return: <span style={{ color: d.ret2025 >= 0 ? "#4ADE80" : "#F87171", fontWeight: 600 }}>{d.ret2025 > 0 ? "+" : ""}{d.ret2025}%</span></div>}
      {d.ret5y !== undefined && <div>5Y Ann.: <span style={{ color: d.ret5y >= 0 ? "#4ADE80" : "#F87171", fontWeight: 600 }}>{d.ret5y > 0 ? "+" : ""}{d.ret5y}%</span></div>}
      {d.ret10y !== undefined && <div>10Y Ann.: <span style={{ color: d.ret10y >= 0 ? "#4ADE80" : "#F87171", fontWeight: 600 }}>{d.ret10y > 0 ? "+" : ""}{d.ret10y}%</span></div>}
      {d.pe && <div>P/E: {d.pe}x</div>}
      {d.savings && <div>Savings Rate: {d.savings}%</div>}
    </div>
  );
};

const TABS = [
  { key: "overview", label: "The Thesis" },
  { key: "returns2025", label: "2025 Returns" },
  { key: "iranwar", label: "Iran War" },
  { key: "hidden", label: "Hidden Wealth" },
  { key: "factors", label: "Hidden Factors" },
  { key: "structural", label: "Structural Gaps" },
  { key: "phdive", label: "PH Deep Dive" },
  { key: "longterm", label: "Long-Term" },
  { key: "radar", label: "Composite" },
];

export default function FaithAndFortune() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTradition, setSelectedTradition] = useState(null);
  const [metric, setMetric] = useState("ret2025");
  const [activeFactor, setActiveFactor] = useState(0);
  const [structView, setStructView] = useState("women");

  const allCountries = useMemo(() => {
    return Object.entries(TRADITIONS).flatMap(([key, t]) =>
      t.countries.map(c => ({ ...c, tradition: key, tradLabel: t.label, tradColor: t.color }))
    );
  }, []);

  const avgByTradition = useMemo(() => {
    return Object.entries(TRADITIONS).map(([key, t]) => {
      const avg = (field) => {
        const vals = t.countries.map(c => c[field]).filter(v => v !== undefined);
        return vals.length ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : 0;
      };
      return {
        tradition: key,
        label: t.label,
        color: t.color,
        icon: t.icon,
        ret2025: avg("ret2025"),
        ret5y: avg("ret5y"),
        ret10y: avg("ret10y"),
        pe: avg("pe"),
        savings: avg("savings"),
        mktcap: +(t.countries.reduce((a, c) => a + c.mktcap, 0)).toFixed(1),
        count: t.countries.length,
      };
    }).sort((a, b) => b[metric] - a[metric]);
  }, [metric]);

  const metricLabel = { ret2025: "2025 Return %", ret5y: "5Y Ann. Return %", ret10y: "10Y Ann. Return %" };

  const filteredCountries = useMemo(() => {
    let list = selectedTradition
      ? allCountries.filter(c => c.tradition === selectedTradition)
      : allCountries;
    return [...list].sort((a, b) => b[metric] - a[metric]);
  }, [selectedTradition, allCountries, metric]);

  const scatterData = useMemo(() => {
    return Object.entries(TRADITIONS).map(([key, t]) => ({
      data: t.countries.map(c => ({
        ...c, tradition: key, tradColor: t.color,
        x: c.savings, y: c.ret10y, z: c.mktcap * 100,
      }))
    }));
  }, []);

  const radarData = useMemo(() => {
    const metrics = [
      { key: "ret2025", label: "2025 Return", max: 80 },
      { key: "ret5y", label: "5Y Return", max: 20 },
      { key: "ret10y", label: "10Y Return", max: 15 },
      { key: "savings", label: "Savings Rate", max: 50 },
      { key: "pe", label: "P/E Ratio", max: 25 },
    ];
    return metrics.map(m => {
      const row = { metric: m.label };
      Object.entries(TRADITIONS).forEach(([key, t]) => {
        const vals = t.countries.map(c => c[m.key]).filter(v => v !== undefined);
        const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
        row[key] = Math.max(0, +((avg / m.max) * 100).toFixed(0));
      });
      return row;
    });
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(175deg, #0F0C0A 0%, #1A1614 40%, #0F0C0A 100%)",
      color: "#E8E0D6",
      fontFamily: "'DM Sans', sans-serif",
      padding: 0, margin: 0,
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        padding: "48px 32px 0", maxWidth: 1100, margin: "0 auto",
        borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: 32
      }}>
        <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 12 }}>
          DeLorean Partners Research • Cultural Capital Series
        </div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 5vw, 52px)",
          fontWeight: 300, margin: 0, lineHeight: 1.1, letterSpacing: -1,
          background: "linear-gradient(135deg, #E8E0D6 0%, #C4A882 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          Faith & Fortune
        </h1>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(16px, 2.5vw, 22px)",
          fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,0.45)",
          margin: "8px 0 0", lineHeight: 1.4, maxWidth: 700
        }}>
          How civilizational values shape capital markets — from Weber's Protestant Ethic to the Confucian miracle
        </p>
      </div>

      {/* Tabs */}
      <div style={{
        maxWidth: 1100, margin: "0 auto", padding: "20px 32px",
        display: "flex", gap: 4, flexWrap: "wrap",
        borderBottom: "1px solid rgba(255,255,255,0.06)"
      }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
            background: activeTab === t.key ? "rgba(255,255,255,0.08)" : "transparent",
            border: activeTab === t.key ? "1px solid rgba(255,255,255,0.15)" : "1px solid transparent",
            color: activeTab === t.key ? "#E8E0D6" : "rgba(255,255,255,0.4)",
            padding: "8px 16px", borderRadius: 4, cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
            transition: "all 0.2s",
          }}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 32px 48px" }}>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.6)", maxWidth: 700, marginBottom: 32 }}>
              Max Weber famously argued that Protestant Christianity — specifically Calvinist predestination anxiety — uniquely generated the "spirit of capitalism." The rise of Confucian East Asia, Islamic finance, Hindu India, Jewish Israel, and Catholic Europe's 2025 resurgence all challenge that thesis. Click any tradition below.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
              {Object.entries(TRADITIONS).map(([key, t]) => {
                const avg2025 = (t.countries.reduce((a, c) => a + c.ret2025, 0) / t.countries.length).toFixed(1);
                const avg10y = (t.countries.reduce((a, c) => a + c.ret10y, 0) / t.countries.length).toFixed(1);
                return (
                  <div key={key} onClick={() => { setSelectedTradition(key); setActiveTab("returns2025"); }}
                    style={{
                      background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 6, padding: 20, cursor: "pointer",
                      transition: "all 0.25s", borderLeft: `3px solid ${t.color}`,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = `${t.color}44`; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                      <span style={{ fontSize: 28, lineHeight: 1 }}>{t.icon}</span>
                      <div>
                        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: t.color }}>{t.label}</div>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{t.countries.length} markets</div>
                      </div>
                      <div style={{ marginLeft: "auto", textAlign: "right" }}>
                        <div style={{ fontSize: 20, fontWeight: 600, color: avg2025 >= 0 ? "#4ADE80" : "#F87171" }}>
                          {avg2025 > 0 ? "+" : ""}{avg2025}%
                        </div>
                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>2025 avg</div>
                      </div>
                    </div>
                    <p style={{ fontSize: 12, lineHeight: 1.5, color: "rgba(255,255,255,0.45)", margin: "8px 0 0" }}>{t.desc}</p>
                    <div style={{ marginTop: 12, fontSize: 12, color: "rgba(255,255,255,0.5)", display: "flex", gap: 16 }}>
                      <span>10Y: <b style={{ color: avg10y >= 0 ? "#4ADE80" : "#F87171" }}>{avg10y}%</b></span>
                      <span>Markets: {t.countries.map(c => c.code).join(", ")}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Weber Quote */}
            <div style={{
              marginTop: 40, padding: "24px 28px",
              background: "rgba(69,123,157,0.08)", border: "1px solid rgba(69,123,157,0.2)",
              borderRadius: 6, maxWidth: 700
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontStyle: "italic", lineHeight: 1.6, color: "rgba(255,255,255,0.7)" }}>
                "The question of the motive forces in the expansion of modern capitalism is not in the first instance a question of the origin of the capital sums which were available for capitalistic uses, but, above all, of the development of the spirit of capitalism."
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 12 }}>
                — Max Weber, <em>The Protestant Ethic and the Spirit of Capitalism</em> (1905)
              </div>
            </div>
          </div>
        )}

        {/* 2025 RETURNS TAB */}
        {activeTab === "returns2025" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>Filter:</span>
              <button onClick={() => setSelectedTradition(null)} style={{
                background: !selectedTradition ? "rgba(255,255,255,0.1)" : "transparent",
                border: "1px solid rgba(255,255,255,0.12)", borderRadius: 4, padding: "5px 12px",
                color: "#E8E0D6", fontSize: 12, cursor: "pointer", fontFamily: "'DM Sans', sans-serif"
              }}>All</button>
              {Object.entries(TRADITIONS).map(([key, t]) => (
                <button key={key} onClick={() => setSelectedTradition(key)} style={{
                  background: selectedTradition === key ? `${t.color}22` : "transparent",
                  border: `1px solid ${selectedTradition === key ? t.color : "rgba(255,255,255,0.12)"}`,
                  borderRadius: 4, padding: "5px 12px",
                  color: selectedTradition === key ? t.color : "rgba(255,255,255,0.5)",
                  fontSize: 12, cursor: "pointer", fontFamily: "'DM Sans', sans-serif"
                }}>
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            {selectedTradition && TRADITIONS[selectedTradition] && (
              <div style={{
                padding: "16px 20px", marginBottom: 20,
                background: `${TRADITIONS[selectedTradition].color}0A`,
                border: `1px solid ${TRADITIONS[selectedTradition].color}33`,
                borderRadius: 6, fontSize: 13, lineHeight: 1.6,
                color: "rgba(255,255,255,0.6)"
              }}>
                <span style={{ fontWeight: 600, color: TRADITIONS[selectedTradition].color }}>
                  {TRADITIONS[selectedTradition].label} thesis:
                </span>{" "}
                {TRADITIONS[selectedTradition].thesis}
              </div>
            )}

            <div style={{ height: Math.max(350, filteredCountries.length * 32 + 60) }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredCountries} layout="vertical" margin={{ left: 100, right: 40, top: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                    axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                    tickLine={false}
                    domain={["dataMin - 5", "dataMax + 5"]}
                    tickFormatter={v => `${v}%`}
                  />
                  <YAxis type="category" dataKey="name" width={95}
                    tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}
                    axisLine={false} tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                  <Bar dataKey="ret2025" radius={[0, 3, 3, 0]} barSize={18}>
                    {filteredCountries.map((entry, i) => (
                      <Cell key={i} fill={entry.ret2025 >= 0 ? entry.tradColor : "#F8717188"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* IRAN WAR IMPACT TAB */}
        {activeTab === "iranwar" && (() => {
          const warData = [
            { name: "South Korea", tradition: "Confucian", color: "#E63946", drawdown: -12.2, energyDeficit: 5.7, oilDep: 73, scenario_short: -5, scenario_long: -18, note: "73% of oil from Gulf; energy-intensive AI chip fabs" },
            { name: "Thailand", tradition: "Buddhist", color: "#888", drawdown: -10.7, energyDeficit: 7.4, oilDep: 60, scenario_short: -4, scenario_long: -15, note: "Highest energy deficit/GDP; tourism collapse" },
            { name: "Vietnam", tradition: "Confucian", color: "#E63946", drawdown: -8.8, energyDeficit: 4.5, oilDep: 65, scenario_short: -4, scenario_long: -14, note: "<20 days oil reserves; 2025 gains wiped" },
            { name: "Germany", tradition: "Protestant", color: "#457B9D", drawdown: -8.0, energyDeficit: 1.5, oilDep: 35, scenario_short: -3, scenario_long: -12, note: "Industrial engine; VW cutting 50K jobs" },
            { name: "France", tradition: "Catholic", color: "#F4A261", drawdown: -7.7, energyDeficit: 1.7, oilDep: 30, scenario_short: -3, scenario_long: -10, note: "Nuclear buffers some shock; still net importer" },
            { name: "Japan", tradition: "Confucian", color: "#E63946", drawdown: -7.2, energyDeficit: 3.2, oilDep: 90, scenario_short: -3, scenario_long: -12, note: "90% of crude from Middle East via Hormuz" },
            { name: "Italy", tradition: "Catholic", color: "#F4A261", drawdown: -6.6, energyDeficit: 2.0, oilDep: 40, scenario_short: -2, scenario_long: -9, note: "Energy deficit 2% of GDP" },
            { name: "India", tradition: "Hindu", color: "#E76F51", drawdown: -5.7, energyDeficit: 2.8, oilDep: 55, scenario_short: -2, scenario_long: -10, note: "Invoked emergency powers to redirect LPG" },
            { name: "Poland", tradition: "Catholic", color: "#F4A261", drawdown: -6.3, energyDeficit: 1.7, oilDep: 30, scenario_short: -2, scenario_long: -8, note: "Less exposed but eurozone spillover" },
            { name: "United States", tradition: "Protestant", color: "#457B9D", drawdown: -3.0, energyDeficit: -2.5, oilDep: 5, scenario_short: -1, scenario_long: -6, note: "Net exporter; safe-haven flows offset losses" },
            { name: "Taiwan", tradition: "Confucian", color: "#E63946", drawdown: -6.5, energyDeficit: 4.2, oilDep: 50, scenario_short: -3, scenario_long: -11, note: "1/3 of LNG from Qatar; TSMC energy-intensive" },
            { name: "China", tradition: "Confucian", color: "#E63946", drawdown: -1.9, energyDeficit: 1.8, oilDep: 35, scenario_short: -1, scenario_long: -5, note: "Massive reserves; EV/renewables buffer; coal base" },
            { name: "Philippines", tradition: "Catholic", color: "#F4A261", drawdown: -4.5, energyDeficit: 2.5, oilDep: 70, scenario_short: -2, scenario_long: -8, note: "~2mo reserves; 60-95% crude import dependent" },
            { name: "Israel", tradition: "Jewish", color: "#3A86FF", drawdown: -2.0, energyDeficit: 1.5, oilDep: 25, scenario_short: 5, scenario_long: 2, note: "Military victor; defense stocks soaring; shekel strong" },
            { name: "Saudi Arabia", tradition: "Islamic", color: "#2A9D8F", drawdown: 2.5, energyDeficit: -15.9, oilDep: 0, scenario_short: 8, scenario_long: 5, note: "Energy exporter; oil revenue windfall despite production cuts" },
          ].sort((a, b) => a.drawdown - b.drawdown);

          return (
            <div>
              <div style={{
                padding: "16px 20px", marginBottom: 20,
                background: "rgba(230,57,70,0.08)", border: "1px solid rgba(230,57,70,0.25)",
                borderRadius: 6, fontSize: 13, lineHeight: 1.6,
                color: "rgba(255,255,255,0.6)"
              }}>
                <span style={{ fontWeight: 700, color: "#E63946", fontSize: 14 }}>
                  LIVE CRISIS — Operation Epic Fury (Feb 28, 2026–present)
                </span>
                <br />
                The US-Israel war on Iran has triggered the largest oil supply disruption in history. The Strait of Hormuz — through which 20% of global oil transits — is effectively closed. Brent crude has surged from ~$70 to $110+. The crisis is a natural experiment in civilizational resilience: which traditions' markets are built to absorb energy shocks?
              </div>

              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 16 }}>
                Market drawdown since Feb 28, 2026 (as of mid-March) • Sources: Euronews, Bloomberg, Schwab, Capital Economics
              </div>

              <div style={{ height: Math.max(420, warData.length * 30 + 60) }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={warData} layout="vertical" margin={{ left: 110, right: 40, top: 10, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                    <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                      axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
                      tickLine={false}
                      domain={["dataMin - 2", "dataMax + 2"]}
                      tickFormatter={v => `${v}%`}
                    />
                    <YAxis type="category" dataKey="name" width={105}
                      tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}
                      axisLine={false} tickLine={false}
                    />
                    <Tooltip content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload;
                      return (
                        <div style={{
                          background: "rgba(15,12,10,0.95)", border: "1px solid rgba(255,255,255,0.12)",
                          padding: "12px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: 12,
                          color: "#E8E0D6", borderRadius: 4, maxWidth: 260, lineHeight: 1.5,
                          backdropFilter: "blur(12px)"
                        }}>
                          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, fontWeight: 600, color: "#fff" }}>{d.name}</div>
                          <div style={{ color: d.color, fontSize: 11, marginBottom: 6 }}>{d.tradition}</div>
                          <div>Drawdown: <span style={{ color: d.drawdown <= 0 ? "#F87171" : "#4ADE80", fontWeight: 600 }}>{d.drawdown > 0 ? "+" : ""}{d.drawdown}%</span></div>
                          <div>Energy deficit: {d.energyDeficit}% of GDP</div>
                          <div>Gulf oil dependence: {d.oilDep}%</div>
                          <div style={{ marginTop: 6, fontSize: 11, color: "rgba(255,255,255,0.45)" }}>{d.note}</div>
                        </div>
                      );
                    }} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                    <Bar dataKey="drawdown" radius={[0, 3, 3, 0]} barSize={16}>
                      {warData.map((entry, i) => (
                        <Cell key={i} fill={entry.drawdown <= 0 ? (entry.drawdown < -8 ? "#DC2626" : entry.drawdown < -5 ? "#F87171" : "#FDA4AF") : "#4ADE80"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Scenario projections */}
              <div style={{
                marginTop: 28, padding: "20px 24px",
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 6
              }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, marginBottom: 12, color: "#C4A882" }}>
                  Scenario Analysis: Capital Economics & Schwab Projections
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
                  <div style={{ padding: "14px 16px", background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.2)", borderRadius: 6 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#4ADE80", marginBottom: 6 }}>Short War (ends Q1 2026)</div>
                    <div style={{ fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>
                      Brent falls back to $65/bbl by year-end. Hormuz reopens. Markets rebound sharply — but international stocks may not resume outperformance. US GDP 2.25%. Eurozone 1.0%. Asia recovers fastest.
                    </div>
                  </div>
                  <div style={{ padding: "14px 16px", background: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: 6 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#F87171", marginBottom: 6 }}>Long War (3+ months)</div>
                    <div style={{ fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>
                      Brent $130-150/bbl in Q2. Eurozone growth slows to 0.5%. China below 3%. Inflation peaks at 4%+ in Europe, 3% in US, 2.5% in Japan. ECB forced to hike. Fed cuts pushed to mid-2027. $200/bbl not ruled out.
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 16, fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,0.55)" }}>
                  <p style={{ margin: "0 0 10px" }}><strong style={{ color: "#E63946" }}>Confucian markets are the biggest losers.</strong> Korea (-12.2%), Vietnam (-8.8%), Japan (-7.2%), Taiwan (-6.5%). Energy-intensive semiconductor fabs, 73-90% Gulf oil dependence, and thin LNG reserves make this bloc uniquely vulnerable. South Korea activated a $68B market stabilization program.</p>
                  <p style={{ margin: "0 0 10px" }}><strong style={{ color: "#457B9D" }}>Protestant US is the relative safe haven.</strong> Only -3% despite being the aggressor — net energy exporter status, defense stock gains, and safe-haven flows offset losses. But Fed rate cuts now pushed to mid-2027.</p>
                  <p style={{ margin: "0 0 10px" }}><strong style={{ color: "#F4A261" }}>Catholic Europe takes a broad hit.</strong> Germany -8%, France -7.7%, Italy -6.6%. The Philippines (-4.5%) gets hit on both energy imports (70% crude import dependent, ~2 months reserves) and remittance disruption from Gulf workers.</p>
                  <p style={{ margin: "0 0 10px" }}><strong style={{ color: "#2A9D8F" }}>Islamic exporters split.</strong> Saudi Arabia +2.5% on the windfall, but production is actually disrupted. Gulf states face food/water security risk — they import 80-90% of food by sea.</p>
                  <p style={{ margin: "0 0 0" }}><strong style={{ color: "#3A86FF" }}>Jewish Israel is the military victor</strong> — and markets reflect it. Only -2% despite being in the war zone, as the elimination of Iran's threat is seen as removing a decades-long geopolitical discount.</p>
                </div>
              </div>
            </div>
          );
        })()}

        {/* HIDDEN WEALTH TAB */}
        {activeTab === "hidden" && (() => {
          const hiddenData = [
            { tradition: "Hindu", icon: "ॐ", color: "#E76F51", category: "Household Gold", value: 3.8, label: "India: $3.8T", desc: "25,000-35,000 tonnes in homes — 4x US sovereign reserves. Temples hold another 2,500-4,000 tonnes. Largest private gold hoard on Earth. Economically idle but culturally sacred." },
            { tradition: "Confucian", icon: "儒", color: "#E63946", category: "Real Estate", value: 33, label: "China: $33T", desc: "70% of household wealth locked in property. 160T yuan in bank deposits. 90% homeownership. The real estate crisis is forcing the Great Reallocation — into bonds, stocks, and tech." },
            { tradition: "Confucian", icon: "儒", color: "#E63946", category: "Bank Deposits", value: 22, label: "China: $22T+", desc: "160 trillion yuan ($22T) in household savings — a historic high as of May 2025, up 10.3% YoY. The world's largest pool of undeployed capital." },
            { tradition: "Islamic", icon: "☪", color: "#2A9D8F", category: "Sovereign Wealth", value: 4.2, label: "Gulf SWFs: $4.2T", desc: "Saudi PIF ($1.1T), Abu Dhabi ADIA ($1.0T), Kuwait KIA ($0.9T), Qatar QIA ($0.5T). Oil rents converted to permanent capital — the Islamic version of intergenerational wealth transfer." },
            { tradition: "Islamic", icon: "☪", color: "#2A9D8F", category: "Waqf Endowments", value: 1.0, label: "Global Waqf: ~$1T", desc: "Inalienable charitable endowments under Islamic law — property donated in perpetuity. $700B-$1T globally. Cannot be sold, transferred, or gifted. A frozen capital class invisible to markets." },
            { tradition: "Protestant", icon: "✟", color: "#457B9D", category: "Pension Funds", value: 35, label: "US/UK/NL: $35T+", desc: "US pension assets ~$25T, UK ~$3.6T, Netherlands ~$2T. The Protestant 'calling' institutionalized: work, save, compound. The deepest pools of long-duration capital on Earth." },
            { tradition: "Protestant", icon: "✟", color: "#457B9D", category: "Offshore Wealth", value: 8.7, label: "Global: $8.7T", desc: "~10% of global GDP held offshore. Scandinavians: a few % of GDP. Continental Europe: ~15%. Gulf states & Latin America: up to 60% of GDP. Switzerland & Singapore are the vaults." },
            { tradition: "Confucian", icon: "儒", color: "#E63946", category: "Sovereign Wealth", value: 4.8, label: "East Asia SWFs: $4.8T", desc: "Singapore GIC+Temasek ($1.4T), China CIC ($1.3T), South Korea NPS ($1T), Japan GPIF ($1.5T). Confucian discipline made institutional — the world's largest pension fund is Japanese." },
            { tradition: "Jewish", icon: "✡", color: "#3A86FF", category: "VC & Tech IP", value: 0.5, label: "Israel: $0.5T+", desc: "More NASDAQ-listed companies than any country outside the US. $24B in VC funding (2021 peak). The 'startup nation' thesis: military R&D → commercial IP → exit wealth → reinvestment cycle." },
            { tradition: "Catholic", icon: "☦", color: "#F4A261", category: "Remittances", value: 0.65, label: "PH/MX/PL: $0.65T/yr", desc: "Philippines $38B, Mexico $65B, Poland $9B+ annually. The Catholic diaspora's hidden GDP — wealth created abroad, consumed at home. Not captured by any stock index." },
          ];

          const barData = hiddenData.map(d => ({ ...d, displayValue: Math.min(d.value, 20) })).sort((a, b) => b.value - a.value);

          return (
            <div>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", maxWidth: 700, marginBottom: 8 }}>
                Stock market cap tells you where capital is <em>traded</em>. It doesn't tell you where wealth <em>lives</em>. Every civilization has developed its own hidden reservoirs — places where surplus is stored outside the reach of markets, tax authorities, or even GDP statistics.
              </p>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(255,255,255,0.4)", maxWidth: 700, marginBottom: 24 }}>
                These pools dwarf many stock markets. India's household gold alone ($3.8T) exceeds the combined market cap of every stock exchange in Southeast Asia. China's bank deposits ($22T) exceed the GDP of the European Union.
              </p>

              <div style={{ height: Math.max(400, barData.length * 44 + 40) }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} layout="vertical" margin={{ left: 160, right: 40, top: 10, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                    <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                      axisLine={{ stroke: "rgba(255,255,255,0.1)" }} tickLine={false}
                      tickFormatter={v => `$${v}T`}
                    />
                    <YAxis type="category" dataKey="label" width={155}
                      tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}
                      axisLine={false} tickLine={false}
                    />
                    <Tooltip content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload;
                      return (
                        <div style={{
                          background: "rgba(15,12,10,0.95)", border: "1px solid rgba(255,255,255,0.12)",
                          padding: "14px 18px", fontFamily: "'DM Sans', sans-serif", fontSize: 12,
                          color: "#E8E0D6", borderRadius: 4, maxWidth: 300, lineHeight: 1.6,
                          backdropFilter: "blur(12px)"
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                            <span style={{ fontSize: 20 }}>{d.icon}</span>
                            <div>
                              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, fontWeight: 600, color: "#fff" }}>{d.category}</div>
                              <div style={{ color: d.color, fontSize: 11 }}>{d.tradition}</div>
                            </div>
                          </div>
                          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>${d.value}T</div>
                          <div style={{ color: "rgba(255,255,255,0.5)" }}>{d.desc}</div>
                        </div>
                      );
                    }} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                      {barData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} fillOpacity={0.7} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Tradition cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14, marginTop: 28 }}>
                {[
                  { icon: "ॐ", color: "#E76F51", title: "Hindu: The Gold Vault", body: "Indian households hold 25,000+ tonnes — more than all the world's central banks combined (36,000T). At $4,800/oz, that's $3.8T of economically idle wealth. Temples add another $100B+. The Padmanabhaswamy Temple vault in Kerala alone holds ~1,300 tonnes. Gold in India is not an investment — it's a parallel financial system. Married women can legally hold 500g tax-free." },
                  { icon: "儒", color: "#E63946", title: "Confucian: The Concrete & Cash Fortress", body: "China's $33T in residential real estate + $22T in bank deposits = $55T in non-market wealth. That's 3x China's stock market cap. The property crisis is cracking this open — household savings hit 160T yuan in 2025 as money fled real estate into deposits. 90% of retail stock trades are by individuals. The Great Reallocation from concrete to equities is the single biggest capital flow story of the decade." },
                  { icon: "☪", color: "#2A9D8F", title: "Islamic: The Perpetual Endowment", body: "Gulf sovereign wealth ($4.2T) is the visible iceberg. Beneath: ~$1T in waqf endowments — property donated in perpetuity under Islamic law that can never be sold. Plus hawala networks moving $200B+ annually outside banking. The Islamic prohibition on interest created entirely parallel capital structures that Western finance still doesn't fully price." },
                  { icon: "✟", color: "#457B9D", title: "Protestant: The Institutional Machine", body: "The Protestant tradition institutionalized savings into pension funds ($35T), insurance, and endowments — the world's deepest pools of patient capital. But the shadow: ~10% of global GDP ($8.7T) sits offshore. Scandinavians hide almost nothing; Gulf states and Latin America hide up to 60% of GDP. Switzerland and Singapore are the vaults of the Protestant-adjacent financial system." },
                  { icon: "✡", color: "#3A86FF", title: "Jewish: The IP Factory", body: "Israel's hidden wealth isn't gold or real estate — it's intellectual property. More NASDAQ listings than any non-US country. Mandatory military service → Unit 8200 → startup → exit → reinvest. The VC recycling loop creates wealth that lives in cap tables, patent portfolios, and diaspora networks, not in any index." },
                  { icon: "☦", color: "#F4A261", title: "Catholic: The Diaspora Pipeline", body: "The Philippines receives $38B/yr in remittances (9.3% of GDP). Mexico gets $65B. Poland $9B+. Catholic culture's hidden wealth engine isn't domestic — it's the labor export model. OFWs, braceros, and Polish plumbers create a permanent invisible transfer. The Iran war now threatens Gulf-based remittance flows for millions of Filipino families." },
                ].map((card, i) => (
                  <div key={i} style={{
                    padding: "16px 18px", background: "rgba(255,255,255,0.02)",
                    border: `1px solid ${card.color}22`, borderLeft: `3px solid ${card.color}`,
                    borderRadius: 6
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <span style={{ fontSize: 22 }}>{card.icon}</span>
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, fontWeight: 600, color: card.color }}>{card.title}</span>
                    </div>
                    <p style={{ fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,0.5)", margin: 0 }}>{card.body}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* HIDDEN FACTORS TAB */}
        {activeTab === "factors" && (() => {
          const factors = [
            {
              name: "Social Trust",
              icon: "🤝",
              desc: "% saying 'most people can be trusted' — the single strongest cultural predictor of institutional quality and long-run growth",
              data: [
                { tradition: "Protestant", color: "#457B9D", value: 78, label: "Nordics: 78%", note: "Sweden 83% (Pew 2025), Denmark 74%, Norway 72%, Netherlands 79%. Protestant ethic → institutional trust → contract enforcement → deep markets" },
                { tradition: "Confucian", color: "#E63946", value: 56, label: "China: 56%", note: "China 56% (Ipsos), Japan ~44%, Korea ~27%. China's high thin trust enables mega-scale cooperation. Korea is the outlier — the 'low trust chaebol' paradox" },
                { tradition: "Protestant", color: "#457B9D", value: 55, label: "US: 55%", note: "US 55% (Pew 2025), Canada ~70%+. Declining from 70s-era peaks. Partisan polarization is eroding the Protestant trust advantage" },
                { tradition: "Hindu", color: "#E76F51", value: 56, label: "India: 56%", note: "Surprisingly high. Interpersonal trust high, institutional trust low — explains gold hoarding over equity investment" },
                { tradition: "Islamic", color: "#2A9D8F", value: 48, label: "Saudi: 48%", note: "Petro-states show high trust, driven by welfare redistribution. Non-oil Islamic states much lower (Turkey 14%)" },
                { tradition: "Jewish", color: "#3A86FF", value: 42, label: "Israel: 42%", note: "Moderate trust despite tribal politics. Military service as universal bonding institution — 'trust forged under fire'" },
                { tradition: "Catholic", color: "#F4A261", value: 18, label: "LatAm/PH: ~18%", note: "Philippines ~10%, Brazil <15%, Mexico ~15% (Ipsos/WVS). Low trust → weak institutions → capital flight → the Catholic diaspora cycle" },
              ].sort((a, b) => b.value - a.value)
            },
            {
              name: "Shadow Economy",
              icon: "👻",
              desc: "% of GDP operating outside formal tax and regulatory systems — invisible to stock markets but employing billions",
              data: [
                { tradition: "Catholic", color: "#F4A261", value: 35, label: "Philippines: 35%", note: "Massive informal economy — sari-sari stores, tricycle drivers, cash remittances. GDP is severely understated" },
                { tradition: "Hindu", color: "#E76F51", value: 26, label: "India: 26%", note: "$931B shadow economy, 3rd largest globally. Street vendors, unregistered construction, gold loans — a parallel financial system" },
                { tradition: "Islamic", color: "#2A9D8F", value: 24, label: "Indonesia: 24%", note: "Hawala networks, informal retail, cash-based agriculture. Islamic prohibition on interest pushes activity off-books" },
                { tradition: "Confucian", color: "#E63946", value: 20, label: "China: 20%", note: "$3.6T shadow economy — world's largest in absolute terms. Migrant labor, small manufacturing, WeChat gray markets" },
                { tradition: "Catholic", color: "#F4A261", value: 18, label: "Mexico: 18%", note: "$320B informal sector. Drug trade, unregistered retail, agricultural day labor. Formal employment is the exception in many regions" },
                { tradition: "Protestant", color: "#457B9D", value: 7, label: "Germany: 7%", note: "Even orderly Germany has €308B off-books. Construction, freelance services, mini-jobs that slip through" },
                { tradition: "Protestant", color: "#457B9D", value: 5, label: "US: 5%", note: "$1.4T — but that's the size of Turkey's entire GDP. Gig work, cash businesses, undocumented labor" },
                { tradition: "Confucian", color: "#E63946", value: 7, label: "Japan: 7%", note: "$282B. Cash-heavy culture. Family shops, restaurant chains, pachinko parlors. Culturally invisible" },
              ].sort((a, b) => b.value - a.value)
            },
          ];

          const factor = factors[activeFactor];

          return (
            <div>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", maxWidth: 700, marginBottom: 20 }}>
                Markets price what they can see. The deepest civilizational forces — trust, informality, demographics, corruption, family structure — shape returns over decades but never appear on a Bloomberg terminal. These are the invisible hands behind the visible hand.
              </p>

              <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {factors.map((f, i) => (
                  <button key={i} onClick={() => setActiveFactor(i)} style={{
                    background: activeFactor === i ? "rgba(255,255,255,0.1)" : "transparent",
                    border: `1px solid ${activeFactor === i ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: 4, padding: "8px 16px",
                    color: activeFactor === i ? "#E8E0D6" : "rgba(255,255,255,0.4)",
                    fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                    display: "flex", alignItems: "center", gap: 6
                  }}>
                    <span style={{ fontSize: 16 }}>{f.icon}</span> {f.name}
                  </button>
                ))}
              </div>

              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 16, maxWidth: 600 }}>
                {factor.desc}
              </div>

              <div style={{ height: Math.max(300, factor.data.length * 44 + 40) }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={factor.data} layout="vertical" margin={{ left: 140, right: 40, top: 10, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                    <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                      axisLine={{ stroke: "rgba(255,255,255,0.1)" }} tickLine={false}
                      tickFormatter={v => `${v}%`}
                    />
                    <YAxis type="category" dataKey="label" width={135}
                      tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}
                      axisLine={false} tickLine={false}
                    />
                    <Tooltip content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload;
                      return (
                        <div style={{
                          background: "rgba(15,12,10,0.95)", border: "1px solid rgba(255,255,255,0.12)",
                          padding: "12px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: 12,
                          color: "#E8E0D6", borderRadius: 4, maxWidth: 280, lineHeight: 1.5,
                          backdropFilter: "blur(12px)"
                        }}>
                          <div style={{ fontWeight: 600, color: d.color, marginBottom: 4 }}>{d.tradition} • {d.value}%</div>
                          <div style={{ color: "rgba(255,255,255,0.5)" }}>{d.note}</div>
                        </div>
                      );
                    }} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                      {factor.data.map((entry, i) => (
                        <Cell key={i} fill={entry.color} fillOpacity={0.7} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Structural Forces Grid */}
              <div style={{
                marginTop: 32, fontFamily: "'Cormorant Garamond', serif", fontSize: 18,
                fontWeight: 600, color: "#C4A882", marginBottom: 16
              }}>
                More Invisible Hands
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
                {[
                  { icon: "👨‍👩‍👧‍👦", title: "Family Business Structures", body: "Korean chaebols (91 groups) control 76% of total stock market cap. Japanese keiretsu cross-hold shares. Chinese SOEs are 40% of market cap. Indian promoter holdings average 52%. Catholic family firms dominate Spain/Italy. Protestant US has the world's most dispersed ownership — and deepest markets. Ownership concentration is the hidden variable that explains valuation discounts." },
                  { icon: "📉", title: "Demographic Time Bombs", body: "Korea (0.75 fertility in 2024 — world's lowest) and Japan (~1.2) are shrinking. China's working-age population peaked in 2015. India won't peak until 2060 — the Hindu demographic dividend. Philippines (~2.4 fertility) has youth on its side but can't deploy them. Protestant Europe is aging but offsets with immigration. Israel's ultra-Orthodox birth rate (~6.5) is reshaping its economy." },
                  { icon: "🏦", title: "Central Bank Gold Buying", body: "China's PBOC added 316 tonnes in 2023-24. India's RBI is the 2nd largest buyer. Turkey is 3rd. Poland is 4th. Islamic and Hindu central banks are hoarding gold at the fastest pace since the 1960s — a civilizational hedge against dollar hegemony that is invisible in equity markets but underpins currency stability." },
                  { icon: "💸", title: "Corruption & Rent-Seeking", body: "Transparency International's CPI maps almost perfectly onto the religion axis: Protestant Nordics score 80-90, Confucian East Asia 55-65, Catholic Southern Europe 45-55, Hindu India 39, Islamic Gulf 40-50, Catholic Latin America 25-40, Orthodox Russia 26. Corruption is a hidden tax that compounds over decades — it explains why Catholic and Orthodox markets trade at persistent P/E discounts." },
                  { icon: "🕌", title: "Religious Capital Pools", body: "Hindu temples hold $100B+ in gold. Islamic waqf endowments total $700B-$1T globally. The Vatican Bank manages €5B. Jewish diaspora philanthropy networks move $15B+/yr. Buddhist temple economies in Thailand/Myanmar are significant landowners. These pools are economically active but invisible to capital markets — they fund education, healthcare, and social cohesion that GDP measures miss." },
                  { icon: "🌐", title: "Diaspora Network Effects", body: "The Chinese diaspora controls ~60% of SE Asian private corporate wealth despite being <5% of the population. The Indian diaspora runs Silicon Valley and the Gulf's professional class. The Jewish diaspora is the world's most connected per-capita network. The Filipino diaspora sends home $38B/yr. These networks create invisible trade finance, deal flow, and knowledge transfer that no index captures." },
                ].map((card, i) => (
                  <div key={i} style={{
                    padding: "14px 16px", background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6
                  }}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6, color: "rgba(255,255,255,0.7)" }}>
                      <span style={{ marginRight: 6 }}>{card.icon}</span>{card.title}
                    </div>
                    <p style={{ fontSize: 11.5, lineHeight: 1.6, color: "rgba(255,255,255,0.45)", margin: 0 }}>{card.body}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* STRUCTURAL GAPS TAB */}
        {activeTab === "structural" && (() => {
          const views = {
            women: {
              title: "Women's Economic Participation",
              subtitle: "Female labor force participation rate (% of women 15+) — the biggest untapped GDP multiplier",
              data: [
                { name: "Vietnam", tradition: "Confucian", color: "#E63946", value: 68, note: "Highest in Asia. Communist legacy + rice paddy economics = universal female labor" },
                { name: "Singapore", tradition: "Confucian", color: "#E63946", value: 64, note: "Meritocratic policy. Childcare subsidies. Dual-income norm" },
                { name: "China", tradition: "Confucian", color: "#E63946", value: 61, note: "Mao's 'women hold up half the sky' legacy endures despite recent backsliding" },
                { name: "Sweden", tradition: "Protestant", color: "#457B9D", value: 62, note: "Parental leave, subsidized childcare. 80%+ for ages 25-54. Lower 15+ rate reflects older population" },
                { name: "Germany", tradition: "Protestant", color: "#457B9D", value: 57, note: "Rising steadily. Kita expansion. Below Nordic levels. (15+ measure; 25-64 is ~78%)" },
                { name: "US", tradition: "Protestant", color: "#457B9D", value: 57, note: "Stalled since 2000. No paid family leave. The Protestant exception" },
                { name: "Japan", tradition: "Confucian", color: "#E63946", value: 55, note: "M-curve: women exit at childbirth, return part-time. Abenomics pushed this up from 49%" },
                { name: "South Korea", tradition: "Confucian", color: "#E63946", value: 54, note: "Glass ceiling in chaebols. M-curve even steeper than Japan" },
                { name: "Philippines", tradition: "Catholic", color: "#F4A261", value: 50, note: "Near world avg. Higher than India/Saudi/Turkey but below Korea & Japan. Women dominate BPO, nursing, teaching, remittance management" },
                { name: "Brazil", tradition: "Catholic", color: "#F4A261", value: 53, note: "Informal economy inflates this. Many are domestic workers" },
                { name: "Israel", tradition: "Jewish", color: "#3A86FF", value: 60, note: "Secular women ~75%. Ultra-Orthodox ~30%. The two Israels diverge" },
                { name: "Turkey", tradition: "Islamic", color: "#2A9D8F", value: 35, note: "Declining under Erdogan-era social conservatism. Was 34% in 2012" },
                { name: "India", tradition: "Hindu", color: "#E76F51", value: 24, note: "One of the world's lowest. Rising incomes → women withdrawing from labor. A U-curve not yet turning up" },
                { name: "Saudi Arabia", tradition: "Islamic", color: "#2A9D8F", value: 33, note: "Vision 2030 target: 30%+. Up from 17% in 2017. The fastest-moving variable on this chart" },
              ].sort((a, b) => b.value - a.value)
            },
            debt: {
              title: "Household Debt Culture",
              subtitle: "Household debt as % of GDP — leverage is what turns savings into market depth",
              data: [
                { name: "Switzerland", tradition: "Protestant", color: "#457B9D", value: 128, note: "World's highest. Mortgage culture + wealth management hub" },
                { name: "Australia", tradition: "Protestant", color: "#457B9D", value: 112, note: "Housing bubble. Anglo-Protestant credit culture pushed to extremes" },
                { name: "South Korea", tradition: "Confucian", color: "#E63946", value: 105, note: "Jeonse rental system + chaebol debt. The exception to Confucian savings orthodoxy" },
                { name: "Canada", tradition: "Protestant", color: "#457B9D", value: 102, note: "Housing-driven. Toronto/Vancouver real estate as retirement plan" },
                { name: "US", tradition: "Protestant", color: "#457B9D", value: 74, note: "Credit cards, student loans, mortgages. Consumer economy built on future income" },
                { name: "UK", tradition: "Protestant", color: "#457B9D", value: 83, note: "Buy-to-let culture. Credit normalized since Thatcher era" },
                { name: "Japan", tradition: "Confucian", color: "#E63946", value: 68, note: "Falling. Post-bubble deleveraging for 30 years. Balance sheet recession legacy" },
                { name: "France", tradition: "Catholic", color: "#F4A261", value: 66, note: "Moderate. State provides safety net that reduces need for credit" },
                { name: "China", tradition: "Confucian", color: "#E63946", value: 62, note: "Rising fast — was 28% in 2012. Mortgage-driven. The Great Leveraging" },
                { name: "Germany", tradition: "Protestant", color: "#457B9D", value: 52, note: "Surprisingly low. 'Renter nation' — homeownership ~50%. Ordo-liberal culture" },
                { name: "Israel", tradition: "Jewish", color: "#3A86FF", value: 45, note: "Moderate. High housing costs but conservative banking" },
                { name: "India", tradition: "Hindu", color: "#E76F51", value: 15, note: "Almost no consumer credit. Gold IS the credit system. Mortgages ~5% of GDP" },
                { name: "Philippines", tradition: "Catholic", color: "#F4A261", value: 8, note: "Virtually no consumer credit market. Sari-sari stores run on cash. Unbanked population ~47%" },
                { name: "Saudi Arabia", tradition: "Islamic", color: "#2A9D8F", value: 20, note: "Islamic prohibition on interest limits leverage. Murabaha (cost-plus) contracts instead" },
              ].sort((a, b) => b.value - a.value)
            },
            pisa: {
              title: "Education: PISA Scores (2022)",
              subtitle: "Overall PISA score (math/reading/science avg) — the pipeline from classroom to capital markets",
              data: [
                { name: "Singapore", tradition: "Confucian", color: "#E63946", value: 560, note: "World #1 in all three subjects. 41% of students are math top performers vs 9% OECD avg" },
                { name: "Japan", tradition: "Confucian", color: "#E63946", value: 536, note: "#2-3 globally. Maintained scores through COVID. 'Resilient' education system per OECD" },
                { name: "South Korea", tradition: "Confucian", color: "#E63946", value: 527, note: "Top 5. Hagwon (cram school) culture. $20B private tutoring industry" },
                { name: "Taiwan", tradition: "Confucian", color: "#E63946", value: 537, note: "Top 3 in math (547). Feeds directly into TSMC semiconductor talent pipeline" },
                { name: "Estonia", tradition: "Protestant", color: "#457B9D", value: 516, note: "Europe's #1. Digitized education. The Baltic Protestant miracle" },
                { name: "Canada", tradition: "Protestant", color: "#457B9D", value: 497, note: "Above OECD avg. Strong reading. Immigrant integration success" },
                { name: "UK", tradition: "Protestant", color: "#457B9D", value: 489, note: "Near OECD avg. Declining. Class-based education gaps persist" },
                { name: "US", tradition: "Protestant", color: "#457B9D", value: 485, note: "Below OECD avg in math (465). Top 7% in math vs 41% in Singapore. Falling since 2012" },
                { name: "Germany", tradition: "Protestant", color: "#457B9D", value: 480, note: "Record drop. -18 points in math. Immigration integration challenges" },
                { name: "Israel", tradition: "Jewish", color: "#3A86FF", value: 458, note: "Below OECD avg. Ultra-Orthodox schools drag national average. Secular Israel scores ~510+" },
                { name: "Turkey", tradition: "Islamic", color: "#2A9D8F", value: 453, note: "Improving. One of few countries with upward PISA trend since 2003" },
                { name: "Saudi Arabia", tradition: "Islamic", color: "#2A9D8F", value: 389, note: "Well below average. Vision 2030 education reforms still early" },
                { name: "Brazil", tradition: "Catholic", color: "#F4A261", value: 379, note: "Latin America's largest. Deeply unequal. Top 10% comparable to OECD; bottom 90% isn't" },
                { name: "Philippines", tradition: "Catholic", color: "#F4A261", value: 356, note: "Near bottom globally. Almost 0% top performers. 5.5 academic years behind Singapore" },
                { name: "Indonesia", tradition: "Islamic", color: "#2A9D8F", value: 366, note: "Similar to Philippines. Mass education but low quality. Shadow tutoring ubiquitous" },
              ].sort((a, b) => b.value - a.value)
            },
            law: {
              title: "Rule of Law & Property Rights",
              subtitle: "World Justice Project Rule of Law Index (0-1) — contract enforcement is the substrate of capital markets",
              data: [
                { name: "Denmark", tradition: "Protestant", color: "#457B9D", value: 90, note: "World #1. Protestant institutional trust → impartial courts → deep markets" },
                { name: "Norway", tradition: "Protestant", color: "#457B9D", value: 89, note: "#2 globally. Oil wealth managed through transparent institutions" },
                { name: "Germany", tradition: "Protestant", color: "#457B9D", value: 83, note: "Ordoliberalism. Rules-based market economy. Constitutional court as anchor" },
                { name: "Singapore", tradition: "Confucian", color: "#E63946", value: 84, note: "Confucian meritocracy + British common law = unique hybrid. English-language courts" },
                { name: "Japan", tradition: "Confucian", color: "#E63946", value: 78, note: "Strong formal institutions. Informal dispute resolution preferred (wa = harmony)" },
                { name: "South Korea", tradition: "Confucian", color: "#E63946", value: 73, note: "Improving post-reform. But chaebol capture of regulators persists. The 'Korean Discount' lives here" },
                { name: "US", tradition: "Protestant", color: "#457B9D", value: 72, note: "Still strong but declining. Litigation culture. Politicized judiciary concerns" },
                { name: "France", tradition: "Catholic", color: "#F4A261", value: 72, note: "Code Napoleon. Strong state, weaker private property tradition than common law" },
                { name: "Israel", tradition: "Jewish", color: "#3A86FF", value: 64, note: "Strong judiciary but occupation-related splits. Supreme Court activism debated" },
                { name: "Spain", tradition: "Catholic", color: "#F4A261", value: 70, note: "Improved post-EU accession. Bank restructuring restored confidence" },
                { name: "China", tradition: "Confucian", color: "#E63946", value: 47, note: "Party above law. State interference in courts. The ultimate 'China Discount' variable" },
                { name: "India", tradition: "Hindu", color: "#E76F51", value: 50, note: "British common law framework but 40M+ case backlog. Justice delayed = justice denied" },
                { name: "Brazil", tradition: "Catholic", color: "#F4A261", value: 49, note: "Lava Jato raised hopes then collapsed. Institutional capture by elites" },
                { name: "Turkey", tradition: "Islamic", color: "#2A9D8F", value: 42, note: "Declining under Erdogan. Judiciary politicized. Foreign investors pricing this in" },
                { name: "Philippines", tradition: "Catholic", color: "#F4A261", value: 46, note: "Weak enforcement. Land titling chaos. Political dynasties control courts in provinces" },
                { name: "Mexico", tradition: "Catholic", color: "#F4A261", value: 43, note: "Cartel influence on judiciary. AMLO-era judicial reforms controversial" },
              ].sort((a, b) => b.value - a.value)
            }
          };

          const structViews = [
            { key: "women", label: "👩 Women", unit: "%" },
            { key: "debt", label: "💳 Debt", unit: "% GDP" },
            { key: "pisa", label: "📚 PISA", unit: "pts" },
            { key: "law", label: "⚖️ Rule of Law", unit: "/100" },
          ];
          const sv = views[structView];

          return (
            <div>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", maxWidth: 700, marginBottom: 16 }}>
                Four structural forces that markets price slowly but that compound over decades: women's labor, debt culture, education quality, and legal infrastructure. Each one maps onto the tradition axis.
              </p>
              <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
                {structViews.map(v => (
                  <button key={v.key} onClick={() => setStructView(v.key)} style={{
                    background: structView === v.key ? "rgba(255,255,255,0.1)" : "transparent",
                    border: `1px solid ${structView === v.key ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: 4, padding: "7px 14px",
                    color: structView === v.key ? "#E8E0D6" : "rgba(255,255,255,0.4)",
                    fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans', sans-serif"
                  }}>{v.label}</button>
                ))}
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 17, fontWeight: 600, color: "#C4A882", marginBottom: 4 }}>{sv.title}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 16, maxWidth: 600 }}>{sv.subtitle}</div>
              <div style={{ height: Math.max(380, sv.data.length * 30 + 40) }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sv.data} layout="vertical" margin={{ left: 110, right: 40, top: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                    <XAxis type="number" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                      axisLine={{ stroke: "rgba(255,255,255,0.1)" }} tickLine={false} />
                    <YAxis type="category" dataKey="name" width={105}
                      tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11, fontFamily: "'DM Sans', sans-serif" }}
                      axisLine={false} tickLine={false} />
                    <Tooltip content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload;
                      return (
                        <div style={{ background: "rgba(15,12,10,0.95)", border: "1px solid rgba(255,255,255,0.12)", padding: "12px 16px", fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#E8E0D6", borderRadius: 4, maxWidth: 280, lineHeight: 1.5, backdropFilter: "blur(12px)" }}>
                          <div style={{ fontWeight: 600, color: d.color }}>{d.name} • {d.tradition} • {d.value}{structViews.find(v=>v.key===structView)?.unit}</div>
                          <div style={{ color: "rgba(255,255,255,0.5)", marginTop: 4 }}>{d.note}</div>
                        </div>
                      );
                    }} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={18}>
                      {sv.data.map((e, i) => <Cell key={i} fill={e.color} fillOpacity={0.7} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {structView === "pisa" && (
                <div style={{ marginTop: 20, padding: "14px 18px", background: "rgba(230,57,70,0.06)", border: "1px solid rgba(230,57,70,0.15)", borderRadius: 6, fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>
                  <strong style={{ color: "#E63946" }}>The Confucian education monopoly is the single strongest predictor of stock market performance.</strong> The top 6 PISA scores are all Confucian. Singapore's 15-year-olds are 5.5 academic years ahead of the Philippines'. This feeds directly into tech sector weightings, semiconductor talent pipelines, and ultimately earnings growth. The PISA→STEM→AI pipeline is why Confucian markets dominate 2025 returns.
                </div>
              )}
              {structView === "women" && (
                <div style={{ marginTop: 20, padding: "14px 18px", background: "rgba(69,123,157,0.06)", border: "1px solid rgba(69,123,157,0.15)", borderRadius: 6, fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>
                  <strong style={{ color: "#457B9D" }}>The 'missing women' GDP penalty:</strong> McKinsey estimates closing the gender gap in labor participation could add $12T to global GDP by 2030. India alone could add $0.7T. Saudi's jump from 17% to 33% is the fastest structural reform on this chart — a civilizational shift in a single decade.
                </div>
              )}
              {structView === "law" && (
                <div style={{ marginTop: 20, padding: "14px 18px", background: "rgba(196,168,130,0.1)", border: "1px solid rgba(196,168,130,0.2)", borderRadius: 6, fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>
                  <strong style={{ color: "#C4A882" }}>The real Protestant advantage may not be the work ethic — it's property rights.</strong> English common law (Protestant origin) protects minority shareholders. Code Napoleon (Catholic) protects the state. Chinese tradition protects the Party. The "Korean Discount" and "China Discount" are valuation penalties for weak minority shareholder protection — rule of law is the hidden variable behind the P/E ratio.
                </div>
              )}
            </div>
          );
        })()}

        {/* PH DEEP DIVE TAB */}
        {activeTab === "phdive" && (
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 300, marginBottom: 6, color: "rgba(255,255,255,0.8)" }}>
              Why Is the Philippines the Consistent Laggard?
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,0.5)", maxWidth: 700, marginBottom: 24 }}>
              The Philippines ranks last or near-last in <em>every single dimension</em> of this dashboard. The question is whether this is a Catholic problem, a colonial problem, a governance problem, or a geography problem. The honest answer: all four, compounding.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, marginBottom: 28 }}>
              {[
                { label: "2025 Return", value: "-7.3%", color: "#F87171", sub: "PSEi worst in Catholic bloc" },
                { label: "PISA Score", value: "356", color: "#F87171", sub: "5.5 years behind Singapore" },
                { label: "Trust", value: "~10%", color: "#F87171", sub: "Near-bottom globally" },
                { label: "Shadow Economy", value: "~35%", color: "#F87171", sub: "Invisible to markets" },
                { label: "Female LFPR", value: "50%", color: "#4ADE80", sub: "Above India (24%), Saudi (33%)" },
                { label: "Savings Rate", value: "9%", color: "#F87171", sub: "Lowest in the dashboard" },
                { label: "Household Debt", value: "8% GDP", color: "#F4A261", sub: "No consumer credit market" },
                { label: "Rule of Law", value: "0.46", color: "#F87171", sub: "Weak enforcement, dynasty courts" },
                { label: "Remittances", value: "$38B/yr", color: "#4ADE80", sub: "9.3% of GDP — the lifeline" },
                { label: "Fertility", value: "~2.4", color: "#4ADE80", sub: "Demographic dividend exists" },
              ].map((stat, i) => (
                <div key={i} style={{ padding: "12px 14px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6, textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: stat.color, fontFamily: "'Cormorant Garamond', serif" }}>{stat.value}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.6)", marginBottom: 2 }}>{stat.label}</div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>{stat.sub}</div>
                </div>
              ))}
            </div>

            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: "#C4A882", marginBottom: 14 }}>
              The Four Compounding Curses
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
              {[
                { num: "1", title: "Colonial Extraction (Spain → US)", color: "#F4A261",
                  body: "333 years of Spanish rule created the hacienda system, political dynasties, and the Catholic institutional framework — without the Protestant property rights that made American capitalism work. 48 years of American rule added democracy but not the underlying common-law infrastructure. The result: democratic institutions layered on top of extractive colonial ones. Land titling remains chaotic. The Torrens system exists in theory but is unenforceable in practice across most provinces." },
                { num: "2", title: "The Education Chasm", color: "#E63946",
                  body: "PISA 356 — almost no Filipino students reach top proficiency in any subject. The average 15-year-old in the Philippines tests at the level of a 9-year-old in Singapore. This isn't just a funding problem — it's a systemic one. K-12 was only implemented in 2013. English proficiency (PH's comparative advantage) is declining. The BPO sector that employs 1.5M+ Filipinos is built on a shrinking base of English-competent graduates. Meanwhile, Confucian competitors are producing semiconductor engineers." },
                { num: "3", title: "The Trust Deficit & Governance Trap", color: "#2A9D8F",
                  body: "Social trust ~10% — one of the world's lowest. Political dynasties control ~70% of congressional seats. Corruption Perceptions Index: 34/100. Infrastructure corruption scandals in 2025 directly contributed to the PSEi's -7.3% year. Foreign investors registered ₱51.8B in net selling in 2025. The vicious cycle: low trust → weak institutions → corruption → capital flight → underinvestment → low trust. The Philippines has been stuck in this loop since independence." },
                { num: "4", title: "The Middle Income Trap", color: "#E76F51",
                  body: "GDP per capita ~$3,900. The Philippines has been 'middle income' for 50+ years — longer than any Confucian economy was. Korea went from $100 to $35,000 in one generation. The Philippines has gone from $200 to $3,900 in three. The missing ingredient isn't capital (remittances provide that) — it's the institutional and human capital infrastructure to deploy it productively. Confucian economies escaped the trap through education → manufacturing → exports. Catholic Latin America and PH never built the manufacturing base." },
              ].map((card, i) => (
                <div key={i} style={{ padding: "16px 18px", background: "rgba(255,255,255,0.02)", border: `1px solid ${card.color}22`, borderLeft: `3px solid ${card.color}`, borderRadius: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: 20, fontWeight: 700, color: card.color, fontFamily: "'Cormorant Garamond', serif" }}>{card.num}</span>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>{card.title}</span>
                  </div>
                  <p style={{ fontSize: 12, lineHeight: 1.6, color: "rgba(255,255,255,0.45)", margin: 0 }}>{card.body}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, padding: "16px 20px", background: "rgba(74,222,128,0.05)", border: "1px solid rgba(74,222,128,0.15)", borderRadius: 6 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#4ADE80", marginBottom: 8 }}>The Green Shoots (what PH has going for it)</div>
              <div style={{ fontSize: 12, lineHeight: 1.7, color: "rgba(255,255,255,0.5)" }}>
                <strong>Demographics:</strong> ~2.4 fertility rate with a median age of 25. The youngest major economy in Asia. This is a 30-year tailwind if education catches up.
                <br /><strong>Remittances:</strong> $38B/yr is a structural floor under consumption. Diversifying away from Gulf (Iran war risk) toward East Asia and North America.
                <br /><strong>BPO/Services:</strong> 1.5M+ employed, $33B revenue. English advantage persists. AI is a threat but also an upgrade opportunity.
                <br /><strong>Women's participation:</strong> ~50% LFPR is a Catholic-developing-world outlier — much higher than India (24%) and Saudi (33%), though still below Korea (54%) and Japan (55%). Filipino women already run households, businesses, and the OFW economy.
                <br /><strong>Geographic pivot:</strong> ASEAN centrality. Close to the world's fastest-growing economies. South China Sea tensions are a risk but also a strategic lever for US alliance benefits.
              </div>
            </div>

            <div style={{ marginTop: 20, padding: "14px 18px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6, fontSize: 12, lineHeight: 1.7, color: "rgba(255,255,255,0.45)" }}>
              <strong style={{ color: "#C4A882" }}>The bottom line:</strong> The Philippines isn't poor because it's Catholic — Spain and Italy are Catholic too and posted +49% and +32% in 2025. It's poor because Spanish colonialism created extractive institutions, American colonialism added democracy without property rights, and three generations of political dynasties have prevented the institutional reforms that every Confucian economy executed. Culture sets the initial conditions; institutions determine whether you escape the trap. The Philippines hasn't escaped. Yet.
            </div>
          </div>
        )}

        {/* LONG-TERM TAB */}
        {activeTab === "longterm" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              {[
                { key: "ret2025", label: "2025" },
                { key: "ret5y", label: "5-Year" },
                { key: "ret10y", label: "10-Year" },
              ].map(m => (
                <button key={m.key} onClick={() => setMetric(m.key)} style={{
                  background: metric === m.key ? "rgba(255,255,255,0.1)" : "transparent",
                  border: `1px solid ${metric === m.key ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)"}`,
                  borderRadius: 4, padding: "6px 14px",
                  color: metric === m.key ? "#E8E0D6" : "rgba(255,255,255,0.4)",
                  fontSize: 12, cursor: "pointer", fontFamily: "'DM Sans', sans-serif"
                }}>
                  {m.label}
                </button>
              ))}
            </div>

            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 16 }}>
              Average {metricLabel[metric]} by tradition (sorted)
            </div>

            <div style={{ height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={avgByTradition} margin={{ left: 10, right: 30, top: 10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="label" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                    axisLine={{ stroke: "rgba(255,255,255,0.1)" }} tickLine={false} />
                  <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                    axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                  <Bar dataKey={metric} radius={[4, 4, 0, 0]} barSize={48}>
                    {avgByTradition.map((entry, i) => (
                      <Cell key={i} fill={entry[metric] >= 0 ? entry.color : "#F8717188"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Table */}
            <div style={{ overflowX: "auto", marginTop: 28 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                    {["Tradition", "2025 Avg", "5Y Avg", "10Y Avg", "Avg P/E", "Avg Savings", "Mkt Cap ($T)"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: "rgba(255,255,255,0.4)", fontWeight: 500, fontSize: 11, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {avgByTradition.map(t => (
                    <tr key={t.tradition} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 18 }}>{t.icon}</span>
                        <span style={{ color: t.color, fontWeight: 600 }}>{t.label}</span>
                      </td>
                      <td style={{ padding: "10px 12px", color: t.ret2025 >= 0 ? "#4ADE80" : "#F87171", fontWeight: 600 }}>{t.ret2025 > 0 ? "+" : ""}{t.ret2025}%</td>
                      <td style={{ padding: "10px 12px", color: t.ret5y >= 0 ? "#4ADE80" : "#F87171" }}>{t.ret5y > 0 ? "+" : ""}{t.ret5y}%</td>
                      <td style={{ padding: "10px 12px", color: t.ret10y >= 0 ? "#4ADE80" : "#F87171" }}>{t.ret10y > 0 ? "+" : ""}{t.ret10y}%</td>
                      <td style={{ padding: "10px 12px" }}>{t.pe}x</td>
                      <td style={{ padding: "10px 12px" }}>{t.savings}%</td>
                      <td style={{ padding: "10px 12px" }}>${t.mktcap}T</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SCATTER TAB */}
        {activeTab === "scatter" && (
          <div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 4, maxWidth: 600 }}>
              Do high-savings cultures generate better long-term stock returns? The Confucian thesis says yes — but the data is messier than the theory.
            </p>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginBottom: 20 }}>
              X: National Savings Rate (% GDP) • Y: 10Y Annualized Return • Bubble size: Market Cap
            </div>

            <div style={{ height: 420 }}>
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ left: 10, right: 30, top: 10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis type="number" dataKey="x" name="Savings Rate"
                    tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                    axisLine={{ stroke: "rgba(255,255,255,0.1)" }} tickLine={false}
                    label={{ value: "Savings Rate %", position: "bottom", fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
                  />
                  <YAxis type="number" dataKey="y" name="10Y Return"
                    tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                    axisLine={false} tickLine={false}
                    label={{ value: "10Y Ann. Return %", angle: -90, position: "insideLeft", fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
                  />
                  <ZAxis type="number" dataKey="z" range={[40, 400]} />
                  <Tooltip content={<CustomTooltip />} />
                  {scatterData.map((group, gi) => (
                    <Scatter key={gi} data={group.data} fill={group.data[0]?.tradColor || "#888"} fillOpacity={0.7} stroke={group.data[0]?.tradColor} strokeWidth={1} />
                  ))}
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 16, justifyContent: "center" }}>
              {Object.entries(TRADITIONS).map(([key, t]) => (
                <div key={key} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: t.color }} />
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RADAR TAB */}
        {activeTab === "radar" && (
          <div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 20, maxWidth: 600 }}>
              Composite profile: each tradition normalized across 2025 returns, 5-year & 10-year performance, savings rates, and valuation (P/E). Higher = stronger on that dimension.
            </p>

            <div style={{ height: 440 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                  {Object.entries(TRADITIONS).map(([key, t]) => (
                    <Radar key={key} name={t.label} dataKey={key}
                      stroke={t.color} fill={t.color} fillOpacity={0.08} strokeWidth={2}
                    />
                  ))}
                  <Legend
                    formatter={(value) => <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>{value}</span>}
                    iconType="line"
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Takeaways */}
            <div style={{
              marginTop: 28, padding: "20px 24px",
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 6
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, marginBottom: 12, color: "#C4A882" }}>
                Key Takeaways
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,0.55)" }}>
                <p style={{ margin: "0 0 10px" }}><strong style={{ color: "#E63946" }}>Confucian</strong> markets dominated 2025 — Korea surged 76%, Vietnam rallied 41%, and even Japan posted 26%. High savings rates fund deep capital pools. Weber was wrong about Confucianism — but the "Korean Discount" and China's flat decade show culture alone doesn't determine valuation.</p>
                <p style={{ margin: "0 0 10px" }}><strong style={{ color: "#457B9D" }}>Protestant</strong> markets still hold the crown for 10-year compounding, with the US at ~14% annualized. The deepest, most liquid markets. But 2025 was a wake-up call — US at 16% underperformed most global peers.</p>
                <p style={{ margin: "0 0 10px" }}><strong style={{ color: "#F4A261" }}>Catholic</strong> Europe staged the comeback of the year. Spain (+49%), Poland (+47%), Italy (+32%). Bank-heavy indices riding rate normalization. The Philippines was the clear laggard at -7.3% — domestic structural headwinds override cultural tailwinds.</p>
                <p style={{ margin: "0 0 10px" }}><strong style={{ color: "#2A9D8F" }}>Islamic</strong> markets show wide dispersion. Saudi Arabia declined (~-8%) amid weak oil prices, while Turkey barely moved. Islamic finance's asset-backed model showed resilience during prior crises, but 2025 was not their year.</p>
                <p style={{ margin: "0 0 10px" }}><strong style={{ color: "#E76F51" }}>Hindu</strong> India posted a modest +10.5% in 2025 after years of outperformance. Low export dependence and favorable demographics remain intact. The 12.6% 10-year annualized return still makes it a standout structural story.</p>
                <p style={{ margin: "0 0 0" }}><strong style={{ color: "#3A86FF" }}>Jewish</strong> Israel's TA-35 soared 52% in 2025 — one of the world's best performers despite ongoing war. Defense stocks, bank earnings, the Iran overhang lifting, and $2.4B in foreign inflows drove the rally. A unique case: Talmudic commercial traditions, startup-nation innovation culture, and military-industrial complex all in one tiny market.</p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: 48, paddingTop: 20,
          borderTop: "1px solid rgba(255,255,255,0.06)",
          fontSize: 11, color: "rgba(255,255,255,0.25)", lineHeight: 1.5
        }}>
          Sources: MSCI, Bloomberg, FactSet, Visual Capitalist, Goldman Sachs Research, CNN Business, BlackRock, Korea Herald, Focus Taiwan, PSE, Trading Economics. 2025 returns are calendar-year price returns in local currency unless noted. 5Y and 10Y figures are annualized estimates from multiple providers and may mix price/total return. The DAX is natively a total return index (shown here as ~23% price-only per CNN). Tradition classifications are simplified — many countries have multi-faith populations. Savings rates are approximate national figures. This is exploratory analysis, not investment advice.
        </div>
      </div>
    </div>
  );
}
