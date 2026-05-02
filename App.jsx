import { useState, useEffect, useRef, useMemo } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, PieChart, Pie, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, ReferenceLine
} from "recharts";

/* ── FONT LOADER ─────────────────────────────────────────────────────────── */
const FontLoader = () => {
  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap";
    document.head.appendChild(l);
    const s = document.createElement("style");
    s.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: #0A0A0B !important; color: #F5F2EC !important; font-family: 'Syne', sans-serif !important; }

      @keyframes fadeUp   { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
      @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
      @keyframes glowPulse{ 0%,100%{box-shadow:0 0 0 0 rgba(200,255,0,.25)} 50%{box-shadow:0 0 18px 4px rgba(200,255,0,.18)} }
      @keyframes scanLine { 0%{top:-10%} 100%{top:110%} }
      @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:0} }

      /* scrollbar */
      ::-webkit-scrollbar      { width:4px; height:4px; }
      ::-webkit-scrollbar-thumb{ background:#C8FF0055; border-radius:4px; }
      ::-webkit-scrollbar-track{ background:transparent; }

      /* hover states */
      .nav-item:hover   { background:rgba(200,255,0,.07) !important; color:#C8FF00 !important; }
      .nav-item.active  { background:rgba(200,255,0,.10) !important; color:#C8FF00 !important; border-left:2px solid #C8FF00 !important; }
      .card-hover:hover { border-color:rgba(200,255,0,.22) !important; box-shadow:0 0 24px rgba(200,255,0,.08) !important; }
      .btn-acid:hover   { background:#D4FF1A !important; box-shadow:0 0 20px rgba(200,255,0,.4) !important; }
      .btn-ghost:hover  { border-color:#C8FF00 !important; color:#C8FF00 !important; background:rgba(200,255,0,.05) !important; }
      .row-h:hover      { background:rgba(200,255,0,.03) !important; }
      input:focus, select:focus { outline:none; border-color:#C8FF00 !important; box-shadow:0 0 0 3px rgba(200,255,0,.1) !important; }

      /* grain overlay */
      .grain::after {
        content:''; position:fixed; inset:0; pointer-events:none; z-index:9999;
        background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E");
        opacity:.18; mix-blend-mode:overlay;
      }
    `;
    document.head.appendChild(s);
  }, []);
  return null;
};

/* ── BRAND TOKENS ────────────────────────────────────────────────────────── */
const B = {
  black:  "#0A0A0B",
  dark:   "#101012",
  gray:   "#1C1C1E",
  slate:  "#2A2A2D",
  border: "#2A2A2D",
  borderL:"#383838",
  acid:   "#C8FF00",
  acidD:  "#A0CC00",
  white:  "#F5F2EC",
  muted:  "#8E8E96",
  dim:    "#5A5A62",
  green:  "#22C55E",
  red:    "#FF2D55",
  blue:   "#3B82F6",
  purple: "#A855F7",
  amber:  "#F59E0B",
};

/* ── DATA ────────────────────────────────────────────────────────────────── */
const REVENUE_DATA = [
  {m:"Jan",v:38.2},{m:"Fev",v:42.1},{m:"Mar",v:31.5},{m:"Abr",v:28.9},
  {m:"Mai",v:44.8},{m:"Jun",v:52.3},{m:"Jul",v:61.2},{m:"Ago",v:58.9},
  {m:"Set",v:47.6},{m:"Out",v:49.2},{m:"Nov",v:68.4},{m:"Dez",v:74.1},
];

const SEASON_DATA = [
  {p:"Inv 2023",clientes:142,rev:94.2},
  {p:"Natal 23",clientes:89, rev:62.1},
  {p:"Ver 2024",clientes:103,rev:71.4},
  {p:"Inv 2024",clientes:178,rev:118.9},
  {p:"Natal 24",clientes:112,rev:84.3},
];

const RFM_DATA = [
  {name:"VIP",value:58,color:B.acid},
  {name:"Regular",value:142,color:B.blue},
  {name:"Em risco",value:67,color:B.amber},
  {name:"Perdido",value:45,color:B.red},
];

const RADAR_DATA = [
  {m:"Recência",VIP:90,Regular:60,Risco:30},
  {m:"Frequência",VIP:85,Regular:55,Risco:20},
  {m:"Ticket",VIP:95,Regular:58,Risco:25},
  {m:"Engaj.",VIP:88,Regular:50,Risco:15},
  {m:"Retenção",VIP:92,Regular:62,Risco:18},
];

const CLIENTS = [
  {id:1,name:"Mariana Costa",  ini:"MC",email:"mari@email.com",  city:"São Paulo",    last:"2025-04-10",total:12400,buys:47,status:"ativo", seg:"VIP",     seasonal:"ambos",  products:["Kit Premium","Linha Luxo"]},
  {id:2,name:"Beatriz Lima",   ini:"BL",email:"bea@email.com",   city:"São Paulo",    last:"2025-01-20",total:9350, buys:34,status:"ativo", seg:"VIP",     seasonal:"ambos",  products:["Kit Família","Premium"]},
  {id:3,name:"Fernanda Alves", ini:"FA",email:"fer@email.com",   city:"São Paulo",    last:"2024-06-12",total:4820, buys:18,status:"ativo", seg:"VIP",     seasonal:"inverno",products:["Pijama Família","Casaco"]},
  {id:4,name:"Renata Gomes",   ini:"RG",email:"ren@email.com",   city:"São Paulo",    last:"2024-09-18",total:3760, buys:14,status:"ativo", seg:"Regular", seasonal:"verão",  products:["Linha Verão","Acessórios"]},
  {id:5,name:"Priscila Souza", ini:"PS",email:"pri@email.com",   city:"Guarulhos",   last:"2025-03-02",total:2100, buys:9, status:"ativo", seg:"Regular", seasonal:"inverno",products:["Pijama Infantil","Meia"]},
  {id:6,name:"Camila Rocha",   ini:"CR",email:"cam@email.com",   city:"Campinas",    last:"2024-03-08",total:1240, buys:5, status:"inativo",seg:"Em risco",seasonal:"verão",  products:["Biquíni Kids","Canga"]},
  {id:7,name:"Juliana Martins",ini:"JM",email:"jul@email.com",   city:"Rio de Janeiro",last:"2023-11-15",total:680,buys:3, status:"inativo",seg:"Perdido", seasonal:"natal",  products:["Pijama Natal"]},
  {id:8,name:"Tatiana Ferreira",ini:"TF",email:"tat@email.com",  city:"Santo André", last:"2022-12-20",total:340,  buys:2, status:"inativo",seg:"Perdido", seasonal:"natal",  products:["Pijama Natal"]},
];

const CAMPS = [
  {id:1,name:"Inverno 2025 — Reengage",      seg:"Em risco",status:"enviada",sent:120,open:87, click:34,conv:12,rev:4200, date:"15 Mar 2025"},
  {id:2,name:"Natal 2024 — VIP Exclusivo",    seg:"VIP",     status:"enviada",sent:45, open:41, click:28,conv:19,rev:11300,date:"28 Nov 2024"},
  {id:3,name:"Verão 2025 — Novidades",         seg:"Regular", status:"ativa",  sent:89, open:62, click:21,conv:8, rev:2800, date:"01 Abr 2025"},
  {id:4,name:"Clientes Perdidos — Volta Puket",seg:"Perdido", status:"rascunho",sent:0,open:0,  click:0, conv:0, rev:0,    date:"10 Mai 2025"},
];

const NAV = [
  {id:"dash",  label:"Dashboard",     icon:"⬛"},
  {id:"clts",  label:"Clientes",      icon:"⬛"},
  {id:"season",label:"Sazonalidade",  icon:"⬛"},
  {id:"camps", label:"Campanhas",     icon:"⬛"},
  {id:"rpts",  label:"Relatórios",    icon:"⬛"},
  {id:"ai",    label:"Análise IA",    icon:"⬛"},
  {id:"import",label:"Importar Dados",icon:"⬛"},
  {id:"cfg",   label:"Config.",       icon:"⬛"},
];

/* ── TOOLTIP CUSTOM ─────────────────────────────────────────────────────── */
const DarkTooltip = ({ active, payload, label, prefix="R$", suffix="k" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{background:"#1C1C1E",border:`1px solid ${B.acid}33`,borderRadius:8,padding:"10px 14px",
      fontFamily:"Syne,sans-serif",boxShadow:"0 8px 24px rgba(0,0,0,.6)"}}>
      <div style={{fontSize:10,color:B.muted,marginBottom:4,letterSpacing:"0.08em",textTransform:"uppercase"}}>{label}</div>
      {payload.map((p,i)=>(
        <div key={i} style={{fontSize:14,fontWeight:700,color:p.color||B.acid}}>
          {prefix} {p.value}{suffix}
        </div>
      ))}
    </div>
  );
};

/* ── BADGE ───────────────────────────────────────────────────────────────── */
const Badge = ({ label, type }) => {
  const m = {
    ativo:    {bg:"rgba(34,197,94,.12)",  c:B.green,  b:"rgba(34,197,94,.25)"},
    inativo:  {bg:"rgba(255,45,85,.12)",  c:B.red,    b:"rgba(255,45,85,.25)"},
    VIP:      {bg:"rgba(200,255,0,.1)",   c:B.acid,   b:"rgba(200,255,0,.25)"},
    Regular:  {bg:"rgba(59,130,246,.12)", c:B.blue,   b:"rgba(59,130,246,.25)"},
    "Em risco":{bg:"rgba(245,158,11,.12)",c:B.amber,  b:"rgba(245,158,11,.25)"},
    Perdido:  {bg:"rgba(255,45,85,.12)",  c:B.red,    b:"rgba(255,45,85,.25)"},
    enviada:  {bg:"rgba(34,197,94,.12)",  c:B.green,  b:"rgba(34,197,94,.25)"},
    ativa:    {bg:"rgba(59,130,246,.12)", c:B.blue,   b:"rgba(59,130,246,.25)"},
    rascunho: {bg:"rgba(90,90,98,.15)",   c:B.muted,  b:"rgba(90,90,98,.3)"},
  };
  const s = m[type||label]||m.rascunho;
  return (
    <span style={{display:"inline-flex",alignItems:"center",gap:5,background:s.bg,color:s.c,
      border:`1px solid ${s.b}`,borderRadius:4,padding:"3px 9px",fontSize:11,
      fontWeight:700,fontFamily:"Space Mono,monospace",letterSpacing:"0.04em",whiteSpace:"nowrap"}}>
      <span style={{width:4,height:4,borderRadius:"50%",background:s.c,flexShrink:0}}/>
      {label.toUpperCase()}
    </span>
  );
};

/* ── ICONS SVG ───────────────────────────────────────────────────────────── */
const IC = ({ n, s=16, c="currentColor" }) => {
  const p = {
    grid:   "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
    users:  "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
    bar:    "M18 20V10M12 20V4M6 20v-6M2 20h20",
    mail:   "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
    brain:  "M9.5 2A2.5 2.5 0 007 4.5v1A2.5 2.5 0 004.5 8v.5A2.5 2.5 0 002 11v2a2.5 2.5 0 002.5 2.5H5a2.5 2.5 0 002.5 2.5h9A2.5 2.5 0 0019 15.5h.5A2.5 2.5 0 0022 13v-2a2.5 2.5 0 00-2.5-2.5V8A2.5 2.5 0 0017 5.5v-1A2.5 2.5 0 0014.5 2h-5z",
    gear:   "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
    bell:   "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0",
    down:   "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3",
    send:   "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
    trend:  "M23 6L13.5 15.5 8.5 10.5 1 18M17 6h6v6",
    search: "M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z",
    left:   "M15 18l-6-6 6-6",
    build:  "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10",
    cal:    "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",
    eye:    "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 100 6 3 3 0 000-6z",
    plus:   "M12 5v14M5 12h14",
    menu:   "M3 12h18M3 6h18M3 18h18",
    zap:    "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
    upload: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",
    check:  "M20 6L9 17l-5-5",
    alert:  "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
    x:      "M18 6L6 18M6 6l12 12",
    file:   "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
    refresh:"M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15",
  };
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c}
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}>
      <path d={p[n]||""}/>
    </svg>
  );
};

/* ── MINI SPARKLINE ──────────────────────────────────────────────────────── */
const Spark = ({ data, color=B.acid, w=70, h=28 }) => {
  const mx=Math.max(...data),mn=Math.min(...data);
  const pts=data.map((v,i)=>`${(i/(data.length-1))*w},${h-2-((v-mn)/(mx-mn||1))*(h-6)}`).join(" ");
  return (
    <svg width={w} height={h} style={{display:"block",overflow:"visible"}}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx={(data.length-1)/(data.length-1)*w}
        cy={h-2-((data[data.length-1]-mn)/(mx-mn||1))*(h-6)} r="3" fill={color} stroke={B.black} strokeWidth="1.5"/>
    </svg>
  );
};

/* ── MAIN APP ────────────────────────────────────────────────────────────── */
export default function App() {
  const [page,   setPage]   = useState("dash");
  const [slim,   setSlim]   = useState(false);
  const [sel,    setSel]    = useState(null);
  const [srch,   setSrch]   = useState("");
  const [fSt,    setFSt]    = useState("todos");
  const [fSg,    setFSg]    = useState("todos");
  
  // ── SPRINT 2 STATE ────────────────────────────────────────────────────────
  const [clients,     setClients]     = useState(CLIENTS);
  const [editClient,  setEditClient]  = useState(null);
  const [clientSaved, setClientSaved] = useState(false);
  const [campaigns,   setCampaigns]   = useState(CAMPS);
  const [newCamp,     setNewCamp]     = useState(false);
  const [campSaved,   setCampSaved]   = useState(false);
  const [dashPeriod,  setDashPeriod]  = useState("12m");

  // ── IMPORT STATE ──────────────────────────────────────────────────────────
  const [importStep,   setImportStep]   = useState(0); // 0=upload 1=preview 2=mapping 3=done
  const [importFile,   setImportFile]   = useState(null);
  const [importRows,   setImportRows]   = useState([]);
  const [importHeaders,setImportHeaders]= useState([]);
  const [importMapping,setImportMapping]= useState({});
  const [importDrag,   setImportDrag]   = useState(false);
  const [importHistory,setImportHistory]= useState([
    {id:1, file:"clientes_puket_abr2025.csv", rows:312, date:"28 Abr 2025", status:"ok",  source:"PDV Linx"},
    {id:2, file:"vendas_puket_mar2025.csv",   rows:289, date:"01 Abr 2025", status:"ok",  source:"Planilha"},
    {id:3, file:"leads_redes_sociais.csv",    rows:47,  date:"15 Mar 2025", status:"warn",source:"Meta Ads"},
  ]);
  const fileRef = useRef(null);

  

  const expCSV = (data,name) => {
    const keys=Object.keys(data[0]);
    const csv=[keys.join(","),...data.map(r=>keys.map(k=>`"${r[k]}"`).join(","))].join("\n");
    const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
    a.download=name; a.click();
  };

  /* ── SHARED UI ─────────────────────────────────────────────────────────── */
  const Card = ({children, sx, className=""}) => (
    <div className={`card-hover ${className}`} style={{
      background:B.gray, border:`1px solid ${B.border}`,
      borderRadius:12, padding:20,
      boxShadow:"0 2px 8px rgba(0,0,0,.3)",
      transition:"border-color 0.2s,box-shadow 0.2s",
      ...sx
    }}>{children}</div>
  );

  const Btn = ({children,onClick,v="acid",sx}) => (
    <button className={`btn-${v}`} onClick={onClick} style={{
      display:"inline-flex",alignItems:"center",gap:7,cursor:"pointer",
      padding:"8px 16px",borderRadius:6,fontSize:12,fontWeight:700,
      fontFamily:"Space Mono,monospace",letterSpacing:"0.06em",transition:"all 0.15s",
      border:v==="acid"?"none":`1px solid ${B.borderL}`,
      background:v==="acid"?B.acid:v==="ghost"?"transparent":"rgba(255,255,255,0.04)",
      color:v==="acid"?B.black:B.muted,
      boxShadow:v==="acid"?"0 0 16px rgba(200,255,0,.25)":"none",
      ...sx
    }}>{children}</button>
  );

  const Inp = ({sx,...p}) => (
    <input style={{fontFamily:"Syne,sans-serif",fontSize:13,border:`1px solid ${B.border}`,
      borderRadius:8,padding:"9px 14px",background:B.dark,color:B.white,
      width:"100%",transition:"all 0.15s",...sx}} {...p}/>
  );

  const Sel = ({sx,...p}) => (
    <select style={{fontFamily:"Syne,sans-serif",fontSize:13,border:`1px solid ${B.border}`,
      borderRadius:8,padding:"9px 14px",background:B.dark,color:B.white,
      cursor:"pointer",transition:"all 0.15s",...sx}} {...p}/>
  );

  const SH = ({t,sub,action}) => (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
      <div>
        <h1 style={{fontFamily:"Syne,sans-serif",fontSize:22,fontWeight:800,color:B.white,
          letterSpacing:"-0.03em",lineHeight:1.1}}>{t}</h1>
        {sub&&<p style={{fontSize:12,color:B.muted,marginTop:5,fontFamily:"Space Mono,monospace",
          letterSpacing:"0.04em"}}>{sub}</p>}
      </div>
      {action}
    </div>
  );

  const Av = ({ini,size=36}) => (
    <div style={{width:size,height:size,borderRadius:6,background:"rgba(200,255,0,.08)",
      border:`1px solid rgba(200,255,0,.2)`,display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:size/3.2,fontWeight:800,color:B.acid,fontFamily:"Syne,sans-serif",flexShrink:0}}>
      {ini}
    </div>
  );

  const TH = ({ch}) => (
    <th style={{padding:"10px 14px",fontSize:9.5,color:B.dim,fontWeight:700,textTransform:"uppercase",
      letterSpacing:"0.1em",textAlign:"left",fontFamily:"Space Mono,monospace",
      background:B.dark,borderBottom:`1px solid ${B.border}`,whiteSpace:"nowrap"}}>{ch}</th>
  );
  const TD = ({children,b,acid}) => (
    <td style={{padding:"12px 14px",fontSize:13,fontFamily:"Syne,sans-serif",
      color:acid?B.acid:b?B.white:B.muted,fontWeight:b||acid?700:400,
      borderBottom:`1px solid ${B.border}`}}>{children}</td>
  );

  /* ── DASHBOARD ─────────────────────────────────────────────────────────── */
  const DashPage = () => {
    const PERIODS = [{id:"3m",label:"3M"},{id:"6m",label:"6M"},{id:"12m",label:"12M"},{id:"ytd",label:"YTD"}];
    const slices = {"3m":9,"6m":6,"12m":0,"ytd":4};
    const start  = slices[dashPeriod];
    const revSlice = start===0 ? REVENUE_DATA : REVENUE_DATA.slice(start);

    const totalRev  = revSlice.reduce((a,d)=>a+d.v,0);
    const prevSlice = start===0 ? REVENUE_DATA.slice(0,6) : REVENUE_DATA.slice(Math.max(0,start-revSlice.length),start);
    const prevTotal = prevSlice.reduce((a,d)=>a+d.v,0);
    const revChg    = prevTotal ? (((totalRev-prevTotal)/prevTotal)*100).toFixed(1) : 0;

    const kpis = [
      {l:"CLIENTES ATIVOS",  v:"312",  chg:"+18",        cg:B.acid,  sub:"este mês",    spark:[280,290,295,301,308,312]},
      {l:"FATURAMENTO",      v:`${totalRev.toFixed(1)}k`,chg:`${revChg>0?"+":""}${revChg}%`,cg:revChg>=0?B.green:B.red,sub:`vs período anterior`,spark:revSlice.map(d=>d.v)},
      {l:"TICKET MÉDIO",     v:"R$219",chg:"+R$39",      cg:B.green, sub:"vs referência",spark:[180,195,210,200,215,219]},
      {l:"EM RISCO/PERDIDOS",v:"92",   chg:"−8",         cg:B.acid,  sub:"recuperados", spark:[100,97,95,93,94,92]},
    ];

    return (
      <div style={{animation:"fadeUp 0.35s ease"}}>
        {/* HEADER + PERIOD FILTER */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
          <div>
            <h1 style={{fontFamily:"Syne,sans-serif",fontSize:22,fontWeight:800,color:B.white,
              letterSpacing:"-0.03em",lineHeight:1.1}}>Dashboard</h1>
            <p style={{fontSize:12,color:B.muted,marginTop:5,fontFamily:"Space Mono,monospace",letterSpacing:"0.04em"}}>
              // PUKET SP CENTRO · 01.05.2025
            </p>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em"}}>PERÍODO</span>
            <div style={{display:"flex",background:B.gray,border:`1px solid ${B.border}`,borderRadius:8,overflow:"hidden"}}>
              {PERIODS.map(p=>(
                <button key={p.id} onClick={()=>setDashPeriod(p.id)} style={{
                  padding:"7px 14px",fontSize:11,fontWeight:700,fontFamily:"Space Mono,monospace",
                  border:"none",cursor:"pointer",transition:"all 0.15s",letterSpacing:"0.04em",
                  background: dashPeriod===p.id ? B.acid : "transparent",
                  color: dashPeriod===p.id ? B.black : B.dim,
                }}>{p.label}</button>
              ))}
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:18}}>
          {kpis.map((k,i) => (
            <Card key={i} sx={{padding:"18px 20px"}}>
              <div style={{fontSize:9.5,fontWeight:700,color:B.dim,letterSpacing:"0.1em",
                fontFamily:"Space Mono,monospace",marginBottom:12}}>{k.l}</div>
              <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between"}}>
                <div>
                  <div style={{fontSize:28,fontWeight:800,color:B.white,fontFamily:"Syne,sans-serif",
                    letterSpacing:"-0.04em",lineHeight:1}}>{k.v}</div>
                  <div style={{fontSize:11,marginTop:6,fontFamily:"Space Mono,monospace"}}>
                    <span style={{color:k.cg,fontWeight:700}}>{k.chg}</span>
                    <span style={{color:B.dim}}> {k.sub}</span>
                  </div>
                </div>
                <Spark data={k.spark.slice(-revSlice.length||6)} color={i===3?B.amber:B.acid}/>
              </div>
            </Card>
          ))}
        </div>

        {/* CHARTS ROW 1 */}
        <div style={{display:"grid",gridTemplateColumns:"2.2fr 1fr",gap:14,marginBottom:14}}>
          <Card>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif"}}>
                  Faturamento — {PERIODS.find(p=>p.id===dashPeriod)?.label}
                </div>
                <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:2}}>R$ em milhares</div>
              </div>
              <span style={{fontSize:10,color:B.acid,fontFamily:"Space Mono,monospace",
                background:"rgba(200,255,0,.08)",border:"1px solid rgba(200,255,0,.2)",
                borderRadius:4,padding:"3px 10px"}}>R$ {totalRev.toFixed(1)}k PERÍODO</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={revSlice} margin={{top:4,right:4,left:-20,bottom:0}}>
                <defs>
                  <linearGradient id="gr1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={B.acid} stopOpacity={0.25}/>
                    <stop offset="85%" stopColor={B.acid} stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={B.border} vertical={false}/>
                <XAxis dataKey="m" tick={{fill:B.dim,fontSize:9,fontFamily:"Space Mono,monospace"}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:B.dim,fontSize:9,fontFamily:"Space Mono,monospace"}} axisLine={false} tickLine={false}/>
                <Tooltip content={<DarkTooltip/>}/>
                <Area type="monotone" dataKey="v" stroke={B.acid} strokeWidth={2.5}
                  fill="url(#gr1)" dot={{fill:B.acid,r:3,strokeWidth:2,stroke:B.black}}
                  activeDot={{r:5,fill:B.acid,stroke:B.black,strokeWidth:2}}/>
              </AreaChart>
            </ResponsiveContainer>
          </Card>
          <Card>
            <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:4}}>
              Segmentação RFM
            </div>
            <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginBottom:16}}>312 clientes</div>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={RFM_DATA} cx="50%" cy="50%" innerRadius={42} outerRadius={65}
                  dataKey="value" paddingAngle={3}>
                  {RFM_DATA.map((e,i)=><Cell key={i} fill={e.color} stroke="none"/>)}
                </Pie>
                <Tooltip content={({active,payload})=>active&&payload?.length?(
                  <div style={{background:B.gray,border:`1px solid ${payload[0].payload.color}44`,
                    borderRadius:6,padding:"8px 12px",fontFamily:"Space Mono,monospace",fontSize:11}}>
                    <div style={{color:payload[0].payload.color,fontWeight:700}}>{payload[0].name}</div>
                    <div style={{color:B.white}}>{payload[0].value} clientes</div>
                  </div>
                ):null}/>
              </PieChart>
            </ResponsiveContainer>
            <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:8}}>
              {RFM_DATA.map(s=>(
                <div key={s.name} style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <div style={{width:8,height:8,borderRadius:2,background:s.color,flexShrink:0}}/>
                    <span style={{fontSize:11,color:B.muted,fontFamily:"Syne,sans-serif"}}>{s.name}</span>
                  </div>
                  <span style={{fontSize:11,fontWeight:700,color:B.white,fontFamily:"Space Mono,monospace"}}>{s.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* CHARTS ROW 2 */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1.3fr",gap:14,marginBottom:14}}>
          <Card>
            <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:4}}>
              Performance por Segmento
            </div>
            <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginBottom:14}}>Radar RFM</div>
            <ResponsiveContainer width="100%" height={180}>
              <RadarChart data={RADAR_DATA} margin={{top:0,right:20,bottom:0,left:20}}>
                <PolarGrid stroke={B.border} strokeDasharray="3 3"/>
                <PolarAngleAxis dataKey="m" tick={{fill:B.dim,fontSize:9,fontFamily:"Space Mono,monospace"}}/>
                <Radar name="VIP" dataKey="VIP" stroke={B.acid} fill={B.acid} fillOpacity={0.2} strokeWidth={2}/>
                <Radar name="Regular" dataKey="Regular" stroke={B.blue} fill={B.blue} fillOpacity={0.1} strokeWidth={1.5}/>
                <Radar name="Risco" dataKey="Risco" stroke={B.red} fill={B.red} fillOpacity={0.08} strokeWidth={1}/>
              </RadarChart>
            </ResponsiveContainer>
          </Card>
          <Card>
            <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:18}}>
              Alertas dos Agentes
            </div>
            {[
              {type:"SAZONALIDADE",dot:B.acid,   msg:"Inverno 2025 — 178 clientes identificados. Campanha de pré-aquecimento: 15 mai.", time:"AGORA",   action:"CRIAR"},
              {type:"RE-ENGAJAMENTO",dot:B.amber, msg:"47 clientes sem compra +90d. Taxa recuperação histórica: 34%. Fluxo de e-mail sugerido.", time:"2H",    action:"ACIONAR"},
              {type:"VIP ALERT",dot:B.purple,     msg:"Mariana Costa (R$12.4k) sem contato há 45 dias. Abordagem personalizada indicada.", time:"5H",    action:"VER"},
            ].map((a,i)=>(
              <div key={i} style={{display:"flex",alignItems:"flex-start",gap:12,
                padding:"12px 0",borderBottom:i<2?`1px solid ${B.border}`:"none"}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:a.dot,
                  flexShrink:0,marginTop:4,boxShadow:`0 0 8px ${a.dot}`}}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:9,fontWeight:700,color:a.dot,fontFamily:"Space Mono,monospace",
                    letterSpacing:"0.1em",marginBottom:3}}>{a.type} · {a.time}</div>
                  <div style={{fontSize:12,color:B.muted,fontFamily:"Syne,sans-serif",lineHeight:1.45}}>{a.msg}</div>
                </div>
                <button className="btn-ghost" style={{fontSize:9,color:a.dot,fontWeight:700,
                  background:"transparent",border:`1px solid ${a.dot}33`,borderRadius:4,
                  padding:"4px 8px",cursor:"pointer",fontFamily:"Space Mono,monospace",
                  whiteSpace:"nowrap",flexShrink:0}}>{a.action}</button>
              </div>
            ))}
          </Card>
        </div>
      </div>
    );
  };

  /* ── CLIENTS ─────────────────────────────────────────────────────────────  */
  const CltsPage = () => {
    const [srch, setSrch] = useState("");
    const [fSt,  setFSt]  = useState("todos");
    const [fSg,  setFSg]  = useState("todos");
    const filtered = clients.filter(c =>
      (c.name.toLowerCase().includes(srch.toLowerCase()) || c.email.toLowerCase().includes(srch.toLowerCase())) &&
      (fSt==="todos"||c.status===fSt) && (fSg==="todos"||c.seg===fSg)
    );
    return (
    <div style={{animation:"fadeUp 0.35s ease"}}>
      <SH t="Base de Clientes" sub={`// PUKET SP · ${filtered.length} EXIBIDOS`}
        action={<Btn onClick={()=>expCSV(filtered,"clientes_puket.csv")}><IC n="down" s={13} c={B.black}/> EXPORTAR CSV</Btn>}/>
      <Card sx={{marginBottom:14,padding:"14px 18px"}}>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}}>
          <div style={{position:"relative",flex:1,minWidth:220}}>
            <div style={{position:"absolute",top:"50%",left:12,transform:"translateY(-50%)",pointerEvents:"none"}}>
              <IC n="search" s={13} c={B.dim}/>
            </div>
            <Inp placeholder="Buscar nome ou e-mail..." value={srch} onChange={e=>setSrch(e.target.value)} sx={{paddingLeft:36}}/>
          </div>
          <Sel value={fSt} onChange={e=>setFSt(e.target.value)} sx={{width:"auto"}}>
            <option value="todos">TODOS OS STATUS</option>
            <option value="ativo">ATIVO</option>
            <option value="inativo">INATIVO</option>
          </Sel>
          <Sel value={fSg} onChange={e=>setFSg(e.target.value)} sx={{width:"auto"}}>
            <option value="todos">TODOS OS SEGMENTOS</option>
            <option value="VIP">VIP</option>
            <option value="Regular">REGULAR</option>
            <option value="Em risco">EM RISCO</option>
            <option value="Perdido">PERDIDO</option>
          </Sel>
        </div>
      </Card>
      <Card sx={{padding:0,overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr>{["Cliente","Segmento","Status","Última compra","Total gasto","Pedidos","Sazonalidade",""].map(h=><TH key={h} ch={h}/>)}</tr></thead>
          <tbody>
            {filtered.map(c=>(
              <tr key={c.id} className="row-h" style={{cursor:"pointer",transition:"background 0.1s"}}
                onClick={()=>{setSel(c);setPage("detail");}}>
                <TD><div style={{display:"flex",alignItems:"center",gap:10}}>
                  <Av ini={c.ini} size={34}/>
                  <div>
                    <div style={{fontWeight:700,fontSize:13,color:B.white,fontFamily:"Syne,sans-serif"}}>{c.name}</div>
                    <div style={{fontSize:11,color:B.dim,fontFamily:"Space Mono,monospace"}}>{c.email}</div>
                  </div>
                </div></TD>
                <TD><Badge label={c.seg}/></TD>
                <TD><Badge label={c.status} type={c.status}/></TD>
                <TD>{new Date(c.last).toLocaleDateString("pt-BR")}</TD>
                <TD acid>R$ {c.total.toLocaleString("pt-BR")}</TD>
                <TD>{c.buys}</TD>
                <TD><span style={{fontSize:10,color:B.muted,fontFamily:"Space Mono,monospace",textTransform:"uppercase",letterSpacing:"0.06em"}}>{c.seasonal}</span></TD>
                <TD>
                  <button className="btn-ghost" onClick={e=>{e.stopPropagation();setSel(c);setPage("detail");}}
                    style={{background:"transparent",border:`1px solid ${B.border}`,borderRadius:6,
                      padding:"5px 10px",cursor:"pointer",display:"flex",alignItems:"center"}}>
                    <IC n="eye" s={13} c={B.muted}/>
                  </button>
                </TD>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
    );
  };

  /* ── DETAIL ──────────────────────────────────────────────────────────────  */
  const DetailPage = () => {
    const c = sel; if (!c) return null;
    const avg = Math.round(c.total / c.buys);

    const EMPTY_EDIT = { ...c };
    const [draft, setDraft] = useState(EMPTY_EDIT);
    const [editing, setEditing] = useState(false);

    const saveClient = () => {
      setClients(cs => cs.map(x => x.id===draft.id ? draft : x));
      setSel(draft);
      setClientSaved(true);
      setTimeout(()=>{ setClientSaved(false); setEditing(false); }, 1000);
    };

    const FL = ({t,req}) => (
      <div style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",
        marginBottom:5,display:"flex",gap:5}}>{t}{req&&<span style={{color:B.acid}}>*</span>}</div>
    );

    return (
      <div style={{animation:"fadeUp 0.32s ease"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <button onClick={()=>setPage("clts")} style={{display:"flex",alignItems:"center",gap:6,
            background:"transparent",border:"none",cursor:"pointer",color:B.dim,
            fontSize:12,fontFamily:"Space Mono,monospace",letterSpacing:"0.04em"}}>
            <IC n="left" s={13} c={B.dim}/> VOLTAR
          </button>
          <div style={{display:"flex",gap:10}}>
            {editing ? (
              <>
                <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}} onClick={()=>{ setDraft({...c}); setEditing(false); }}>CANCELAR</Btn>
                <Btn onClick={saveClient}>
                  {clientSaved ? <><IC n="check" s={13} c={B.black}/> SALVO!</> : <><IC n="check" s={13} c={B.black}/> SALVAR ALTERAÇÕES</>}
                </Btn>
              </>
            ) : (
              <Btn onClick={()=>setEditing(true)}>EDITAR CLIENTE</Btn>
            )}
          </div>
        </div>

        {/* EDIT FORM */}
        {editing ? (
          <div style={{display:"grid",gap:14}}>
            <Card sx={{border:`1px solid rgba(200,255,0,.2)`}}>
              <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",
                letterSpacing:"0.1em",marginBottom:16}}>DADOS DO CLIENTE</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                <div><FL t="NOME COMPLETO" req/><Inp value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}/></div>
                <div><FL t="E-MAIL" req/><Inp value={draft.email} onChange={e=>setDraft({...draft,email:e.target.value})} type="email"/></div>
                <div><FL t="CIDADE"/><Inp value={draft.city} onChange={e=>setDraft({...draft,city:e.target.value})}/></div>
                <div><FL t="PADRÃO SAZONAL"/>
                  <Sel value={draft.seasonal} onChange={e=>setDraft({...draft,seasonal:e.target.value})} sx={{width:"100%"}}>
                    {["inverno","verão","natal","ambos"].map(s=><option key={s} value={s}>{s}</option>)}
                  </Sel>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
                <div><FL t="SEGMENTO"/>
                  <Sel value={draft.seg} onChange={e=>setDraft({...draft,seg:e.target.value})} sx={{width:"100%"}}>
                    {["VIP","Regular","Em risco","Perdido"].map(s=><option key={s} value={s}>{s}</option>)}
                  </Sel>
                </div>
                <div><FL t="STATUS"/>
                  <Sel value={draft.status} onChange={e=>setDraft({...draft,status:e.target.value})} sx={{width:"100%"}}>
                    <option value="ativo">ATIVO</option><option value="inativo">INATIVO</option>
                  </Sel>
                </div>
                <div><FL t="ÚLTIMA COMPRA"/>
                  <Inp value={draft.last} onChange={e=>setDraft({...draft,last:e.target.value})} type="date"/>
                </div>
              </div>
            </Card>
            <Card sx={{border:`1px solid rgba(200,255,0,.2)`}}>
              <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",
                letterSpacing:"0.1em",marginBottom:16}}>MÉTRICAS (EDIÇÃO MANUAL)</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                <div><FL t="TOTAL GASTO (R$)"/>
                  <Inp value={draft.total} onChange={e=>setDraft({...draft,total:Number(e.target.value)})} type="number"/>
                </div>
                <div><FL t="Nº DE PEDIDOS"/>
                  <Inp value={draft.buys} onChange={e=>setDraft({...draft,buys:Number(e.target.value)})} type="number"/>
                </div>
              </div>
            </Card>
            <Card sx={{border:`1px solid rgba(200,255,0,.2)`}}>
              <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",
                letterSpacing:"0.1em",marginBottom:16}}>PRODUTOS PREFERIDOS</div>
              {draft.products.map((p,i)=>(
                <div key={i} style={{display:"flex",gap:8,marginBottom:8}}>
                  <Inp value={p} onChange={e=>{
                    const ps=[...draft.products]; ps[i]=e.target.value; setDraft({...draft,products:ps});
                  }}/>
                  <button onClick={()=>setDraft({...draft,products:draft.products.filter((_,j)=>j!==i)})}
                    style={{background:"transparent",border:`1px solid rgba(255,45,85,.25)`,
                      borderRadius:6,padding:"0 10px",cursor:"pointer"}}>
                    <IC n="x" s={12} c={B.red}/>
                  </button>
                </div>
              ))}
              <button onClick={()=>setDraft({...draft,products:[...draft.products,""]})}
                style={{background:"transparent",border:`1px solid ${B.borderL}`,borderRadius:6,
                  padding:"7px 12px",cursor:"pointer",fontSize:10,color:B.dim,
                  fontFamily:"Space Mono,monospace",display:"flex",alignItems:"center",gap:5}}>
                <IC n="plus" s={11} c={B.dim}/> ADICIONAR PRODUTO
              </button>
            </Card>
          </div>
        ) : (
          /* VIEW MODE */
          <>
            <div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr 1fr",gap:14,marginBottom:14}}>
              <Card>
                <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:18}}>
                  <Av ini={c.ini} size={48}/>
                  <div>
                    <div style={{fontSize:19,fontWeight:800,color:B.white,fontFamily:"Syne,sans-serif",letterSpacing:"-0.03em"}}>{c.name}</div>
                    <div style={{fontSize:11,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:2}}>{c.email}</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:8,marginBottom:18}}><Badge label={c.seg}/><Badge label={c.status} type={c.status}/></div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  {[["CIDADE",c.city],["SAZONAL",c.seasonal],["PEDIDOS",`${c.buys}x`],["MEMBRO","Jan 2022"]].map(([l,v])=>(
                    <div key={l}>
                      <div style={{fontSize:9,color:B.dim,letterSpacing:"0.1em",fontFamily:"Space Mono,monospace",marginBottom:3}}>{l}</div>
                      <div style={{fontSize:13,color:B.white,fontWeight:700,fontFamily:"Syne,sans-serif",textTransform:"capitalize"}}>{v}</div>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <div style={{fontWeight:700,fontSize:13,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:14}}>Métricas RFM</div>
                {[["TOTAL GASTO",`R$ ${c.total.toLocaleString("pt-BR")}`,B.acid],["TICKET MÉDIO",`R$ ${avg}`,B.green],
                  ["PEDIDOS",c.buys,B.blue],["ÚLTIMA COMPRA",new Date(c.last).toLocaleDateString("pt-BR"),B.muted]].map(([l,v,col])=>(
                  <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:`1px solid ${B.border}`}}>
                    <span style={{fontSize:9,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em"}}>{l}</span>
                    <span style={{fontSize:13,fontWeight:700,color:col,fontFamily:"Syne,sans-serif"}}>{v}</span>
                  </div>
                ))}
              </Card>
              <Card>
                <div style={{fontWeight:700,fontSize:13,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:14}}>Produtos Preferidos</div>
                {c.products.map(p=>(
                  <div key={p} style={{background:B.dark,border:`1px solid ${B.border}`,borderRadius:8,
                    padding:"9px 14px",marginBottom:8,fontSize:12,color:B.acid,fontFamily:"Syne,sans-serif",fontWeight:600}}>
                    {p}
                  </div>
                ))}
              </Card>
            </div>
            <Card sx={{border:`1px solid rgba(200,255,0,.2)`,background:"rgba(200,255,0,.03)"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <IC n="zap" s={15} c={B.acid}/>
                <span style={{fontWeight:800,fontSize:13,color:B.acid,fontFamily:"Syne,sans-serif",letterSpacing:"-0.01em"}}>
                  Recomendação — Agente neuraxIA
                </span>
              </div>
              <p style={{fontSize:13,color:B.muted,lineHeight:1.65,fontFamily:"Syne,sans-serif"}}>
                {c.status==="inativo"
                  ?`${c.name} sem compras desde ${new Date(c.last).toLocaleDateString("pt-BR")}. Padrão sazonal "${c.seasonal}" + ${c.buys} pedidos históricos. Recomendo fluxo de re-engajamento com curadoria ${c.seasonal==="inverno"?"Inverno 2025":c.seasonal==="natal"?"Natal Antecipado":"Verão 2025"}. Taxa estimada de reativação: 28–34%.`
                  :`${c.name} — cliente ${c.seg}. Ticket médio R$ ${avg}${avg>180?" — acima da média da loja":""}. Com ${c.buys} pedidos, recomendo inclusão em programa de acesso antecipado e comunicação pré-lançamento da linha "${c.products[0]}".`}
              </p>
              <div style={{display:"flex",gap:10,marginTop:14}}>
                <Btn><IC n="zap" s={13} c={B.black}/> ACIONAR CAMPANHA</Btn>
                <Btn v="ghost" sx={{color:B.muted,border:`1px solid ${B.borderL}`}}><IC n="mail" s={13} c={B.muted}/> GERAR E-MAIL</Btn>
              </div>
            </Card>
          </>
        )}
      </div>
    );
  };

  /* ── SEASON ──────────────────────────────────────────────────────────────  */
  const SeasonPage = () => (
    <div style={{animation:"fadeUp 0.35s ease"}}>
      <SH t="Padrões Sazonais" sub="// PUKET SP · HISTÓRICO 5 PERÍODOS"
        action={<Btn onClick={()=>expCSV(SEASON_DATA,"sazonalidade.csv")}><IC n="down" s={13} c={B.black}/> EXPORTAR</Btn>}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14,marginBottom:14}}>
        {[
          {l:"PICO INVERNO",v:"Jun – Ago",sub:"178 clientes · R$ 118.9k",c:B.acid,glow:true},
          {l:"PICO NATAL",  v:"Nov – Dez",sub:"112 clientes · R$ 84.3k", c:B.purple},
          {l:"PICO VERÃO",  v:"Dez – Fev",sub:"103 clientes · R$ 71.4k", c:B.blue},
        ].map(k=>(
          <Card key={k.l} sx={{borderTop:`2px solid ${k.c}`,padding:"18px 20px",
            ...(k.glow&&{boxShadow:`0 0 20px rgba(200,255,0,.08)`})}}>
            <div style={{fontSize:9.5,fontWeight:700,color:B.dim,letterSpacing:"0.1em",
              fontFamily:"Space Mono,monospace",marginBottom:8}}>{k.l}</div>
            <div style={{fontSize:22,fontWeight:800,color:k.c,fontFamily:"Syne,sans-serif",
              letterSpacing:"-0.03em",marginBottom:4}}>{k.v}</div>
            <div style={{fontSize:11,color:B.muted,fontFamily:"Space Mono,monospace"}}>{k.sub}</div>
          </Card>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1.5fr 1fr",gap:14,marginBottom:14}}>
        <Card>
          <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:4}}>Receita por Período</div>
          <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginBottom:16}}>R$ em milhares</div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={SEASON_DATA} margin={{top:4,right:4,left:-20,bottom:0}} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke={B.border} vertical={false}/>
              <XAxis dataKey="p" tick={{fill:B.dim,fontSize:9,fontFamily:"Space Mono,monospace"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:B.dim,fontSize:9,fontFamily:"Space Mono,monospace"}} axisLine={false} tickLine={false}/>
              <Tooltip content={<DarkTooltip suffix="k"/>}/>
              <Bar dataKey="rev" radius={[4,4,0,0]}>
                {SEASON_DATA.map((e,i)=>(
                  <Cell key={i} fill={i===3?B.acid:`rgba(200,255,0,${0.3+i*0.1})`}/>
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:4}}>Clientes Ativos</div>
          <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginBottom:16}}>por período sazonal</div>
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={SEASON_DATA} margin={{top:4,right:4,left:-20,bottom:0}}>
              <CartesianGrid strokeDasharray="3 3" stroke={B.border} vertical={false}/>
              <XAxis dataKey="p" tick={{fill:B.dim,fontSize:9,fontFamily:"Space Mono,monospace"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:B.dim,fontSize:9,fontFamily:"Space Mono,monospace"}} axisLine={false} tickLine={false}/>
              <Tooltip content={<DarkTooltip prefix="" suffix=" clientes"/>}/>
              <Line type="monotone" dataKey="clientes" stroke={B.blue} strokeWidth={2.5}
                dot={{fill:B.blue,r:4,stroke:B.black,strokeWidth:2}}/>
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <Card sx={{border:`1px solid rgba(200,255,0,.15)`,background:"rgba(200,255,0,.02)"}}>
        <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:10}}>
          <IC n="trend" s={14} c={B.acid}/>
          <span style={{fontWeight:800,fontSize:12,color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.04em"}}>
            PREVISÃO INVERNO 2025 — AGENTE IA · CONFIANÇA 87%
          </span>
        </div>
        <p style={{fontSize:13,color:B.muted,lineHeight:1.65,fontFamily:"Syne,sans-serif"}}>
          Com base em 5 períodos históricos, o <span style={{color:B.white,fontWeight:700}}>Inverno 2025 (Jun–Ago)</span> deve atingir <span style={{color:B.acid,fontWeight:700}}>180–200 clientes ativos</span> e faturamento de <span style={{color:B.acid,fontWeight:700}}>R$ 125k–140k</span>. Campanha de pré-aquecimento recomendada: <span style={{color:B.white,fontWeight:700}}>15 de maio</span>. Produto foco: Pijama Família + Casaco Infantil Premium.
        </p>
      </Card>
    </div>
  );

  /* ── CAMPAIGNS ───────────────────────────────────────────────────────────  */
  const CampsPage = () => {
    const EMPTY_CAMP = {
      name:"", seg:"VIP", type:"E-mail", subject:"", body:"", schedule:"imediato",
      scheduleDate:"", scheduleTime:"", status:"rascunho", sent:0, open:0, click:0, conv:0, rev:0,
      date: new Date().toLocaleDateString("pt-BR",{day:"2-digit",month:"short",year:"numeric"}),
    };
    const [form, setForm] = useState(EMPTY_CAMP);
    const FL = ({t,req}) => (
      <div style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",
        marginBottom:5,display:"flex",gap:4}}>{t}{req&&<span style={{color:B.acid}}>*</span>}</div>
    );

    const submitCamp = () => {
      if (!form.name.trim() || !form.subject.trim()) return;
      const entry = { ...form, id: campaigns.length + 1 };
      setCampaigns(cs => [entry, ...cs]);
      setCampSaved(true);
      setTimeout(()=>{ setCampSaved(false); setNewCamp(false); setForm(EMPTY_CAMP); }, 1000);
    };

    const totSent  = campaigns.reduce((a,c)=>a+c.sent,0);
    const avgOpen  = campaigns.filter(c=>c.sent>0).reduce((a,c,_,arr)=>a+Math.round((c.open/c.sent)*100)/arr.length,0);
    const totRev   = campaigns.reduce((a,c)=>a+c.rev,0);

    return (
      <div style={{animation:"fadeUp 0.35s ease"}}>
        {/* CAMPAIGN CREATION MODAL */}
        {newCamp && (
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.8)",zIndex:999,
            display:"flex",alignItems:"flex-start",justifyContent:"center",
            backdropFilter:"blur(4px)",overflowY:"auto",padding:"24px 0"}}>
            <Card sx={{maxWidth:640,width:"95%",border:`1px solid rgba(200,255,0,.2)`,animation:"fadeUp 0.2s ease"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
                <div>
                  <div style={{fontSize:17,fontWeight:800,color:B.white,fontFamily:"Syne,sans-serif",letterSpacing:"-0.03em"}}>Nova Campanha</div>
                  <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:2}}>CRIAR CAMPANHA DE E-MAIL</div>
                </div>
                <button onClick={()=>setNewCamp(false)} style={{background:"transparent",border:`1px solid ${B.border}`,
                  borderRadius:6,padding:"6px 10px",cursor:"pointer"}}>
                  <IC n="x" s={14} c={B.muted}/>
                </button>
              </div>

              {/* IDENTIFICAÇÃO */}
              <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",
                letterSpacing:"0.1em",marginBottom:12,paddingBottom:6,borderBottom:`1px solid ${B.border}`}}>IDENTIFICAÇÃO</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
                <div style={{gridColumn:"1/-1"}}><FL t="NOME DA CAMPANHA" req/>
                  <Inp value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Ex: Inverno 2025 — Re-engajamento VIP"/>
                </div>
                <div><FL t="TIPO"/>
                  <Sel value={form.type} onChange={e=>setForm({...form,type:e.target.value})} sx={{width:"100%"}}>
                    {["E-mail","SMS","WhatsApp","Push"].map(t=><option key={t}>{t}</option>)}
                  </Sel>
                </div>
                <div><FL t="SEGMENTO-ALVO" req/>
                  <Sel value={form.seg} onChange={e=>setForm({...form,seg:e.target.value})} sx={{width:"100%"}}>
                    {["VIP","Regular","Em risco","Perdido","Todos"].map(s=><option key={s}>{s}</option>)}
                  </Sel>
                </div>
              </div>

              {/* CONTEÚDO */}
              <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",
                letterSpacing:"0.1em",marginBottom:12,paddingBottom:6,borderBottom:`1px solid ${B.border}`}}>CONTEÚDO DO E-MAIL</div>
              <div style={{display:"grid",gap:12,marginBottom:16}}>
                <div><FL t="ASSUNTO DO E-MAIL" req/>
                  <Inp value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}
                    placeholder="Ex: Novidades da linha Inverno chegaram 🧥"/>
                </div>
                <div><FL t="CORPO DA MENSAGEM"/>
                  <textarea value={form.body} onChange={e=>setForm({...form,body:e.target.value})}
                    placeholder="Olá {nome}, temos novidades exclusivas para você..."
                    rows={5} style={{fontFamily:"Syne,sans-serif",fontSize:13,border:`1px solid ${B.border}`,
                      borderRadius:8,padding:"9px 14px",background:B.dark,color:B.white,
                      width:"100%",resize:"vertical",transition:"all 0.15s",
                      boxSizing:"border-box",lineHeight:1.55}}/>
                </div>
                {/* TEMPLATE PILLS */}
                <div>
                  <FL t="USAR TEMPLATE RÁPIDO"/>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                    {[
                      {l:"Re-engajamento", body:"Olá {nome}, sentimos sua falta! Preparamos uma seleção especial baseada no que você ama. Volte e aproveite."},
                      {l:"Sazonalidade",   body:"Olá {nome}, a estação chegou e trouxemos as novidades que você estava esperando. Confira nossa coleção exclusiva."},
                      {l:"VIP Exclusivo",  body:"Olá {nome}, como cliente especial, você tem acesso antecipado aos lançamentos desta temporada. Aproveite!"},
                    ].map(t=>(
                      <button key={t.l} onClick={()=>setForm({...form,body:t.body})}
                        style={{background:"rgba(200,255,0,.06)",border:`1px solid rgba(200,255,0,.2)`,
                          borderRadius:6,padding:"5px 12px",cursor:"pointer",fontSize:10,
                          color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.04em"}}>
                        {t.l}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* AGENDAMENTO */}
              <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",
                letterSpacing:"0.1em",marginBottom:12,paddingBottom:6,borderBottom:`1px solid ${B.border}`}}>AGENDAMENTO</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:22}}>
                <div><FL t="QUANDO ENVIAR"/>
                  <Sel value={form.schedule} onChange={e=>setForm({...form,schedule:e.target.value})} sx={{width:"100%"}}>
                    <option value="imediato">IMEDIATO</option>
                    <option value="agendado">AGENDAR DATA</option>
                    <option value="rascunho">SALVAR RASCUNHO</option>
                  </Sel>
                </div>
                {form.schedule==="agendado" && (
                  <>
                    <div><FL t="DATA"/><Inp type="date" value={form.scheduleDate} onChange={e=>setForm({...form,scheduleDate:e.target.value})}/></div>
                    <div><FL t="HORÁRIO"/><Inp type="time" value={form.scheduleTime} onChange={e=>setForm({...form,scheduleTime:e.target.value})}/></div>
                  </>
                )}
              </div>

              {/* PREVIEW STATS */}
              <div style={{background:B.dark,border:`1px solid ${B.border}`,borderRadius:8,
                padding:"12px 16px",marginBottom:20}}>
                <div style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",marginBottom:8}}>
                  ESTIMATIVA DE ALCANCE — SEGMENTO: {form.seg.toUpperCase()}
                </div>
                <div style={{display:"flex",gap:24}}>
                  {[
                    ["Elegíveis", form.seg==="VIP"?"58":form.seg==="Regular"?"142":form.seg==="Em risco"?"67":form.seg==="Perdido"?"45":"312"],
                    ["Abertura est.","~68%"],["Clique est.","~24%"],["Conversão est.","~8%"],
                  ].map(([l,v])=>(
                    <div key={l}>
                      <div style={{fontSize:9,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.06em",marginBottom:2}}>{l}</div>
                      <div style={{fontSize:15,fontWeight:800,color:B.acid,fontFamily:"Syne,sans-serif"}}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
                <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}} onClick={()=>setNewCamp(false)}>CANCELAR</Btn>
                <Btn onClick={submitCamp}>
                  {campSaved
                    ? <><IC n="check" s={13} c={B.black}/> CRIADA!</>
                    : form.schedule==="imediato"
                      ? <><IC n="send" s={13} c={B.black}/> ENVIAR AGORA</>
                      : form.schedule==="agendado"
                        ? <><IC n="cal" s={13} c={B.black}/> AGENDAR</>
                        : <><IC n="file" s={13} c={B.black}/> SALVAR RASCUNHO</>
                  }
                </Btn>
              </div>
            </Card>
          </div>
        )}

        <SH t="Campanhas de Marketing" sub="// PUKET SP · HISTÓRICO E PERFORMANCE"
          action={<div style={{display:"flex",gap:10}}>
            <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}}
              onClick={()=>expCSV(campaigns,"campanhas.csv")}><IC n="down" s={13} c={B.muted}/> EXPORTAR</Btn>
            <Btn onClick={()=>{ setForm(EMPTY_CAMP); setNewCamp(true); }}><IC n="plus" s={13} c={B.black}/> NOVA CAMPANHA</Btn>
          </div>}/>

        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:18}}>
          {[
            {l:"CAMPANHAS CRIADAS",  v:String(campaigns.length),       sub:`${campaigns.filter(c=>c.status==="rascunho").length} em rascunho`},
            {l:"ABERTURA MÉDIA",     v:`${avgOpen.toFixed(0)}%`,        sub:"acima da média do setor"},
            {l:"TOTAL ENVIADOS",     v:String(totSent),                 sub:"e-mails disparados"},
            {l:"RECEITA GERADA",     v:`R$${(totRev/1000).toFixed(1)}k`,sub:"atribuída às campanhas"},
          ].map((k,i)=>(
            <Card key={i} sx={{padding:"18px 20px"}}>
              <div style={{fontSize:9.5,fontWeight:700,color:B.dim,letterSpacing:"0.1em",fontFamily:"Space Mono,monospace",marginBottom:10}}>{k.l}</div>
              <div style={{fontSize:26,fontWeight:800,color:B.acid,fontFamily:"Syne,sans-serif",letterSpacing:"-0.03em",lineHeight:1}}>{k.v}</div>
              <div style={{fontSize:11,color:B.dim,marginTop:6,fontFamily:"Space Mono,monospace"}}>{k.sub}</div>
            </Card>
          ))}
        </div>

        <Card sx={{padding:0,overflow:"hidden"}}>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr>{["Campanha","Tipo","Status","Enviados","Abertura","Cliques","Conversões","Receita"].map(h=><TH key={h} ch={h}/>)}</tr></thead>
            <tbody>
              {campaigns.map(c=>(
                <tr key={c.id} className="row-h" style={{transition:"background 0.1s"}}>
                  <TD><div>
                    <div style={{fontWeight:700,fontSize:13,color:B.white,fontFamily:"Syne,sans-serif"}}>{c.name}</div>
                    <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:2}}>{c.seg} · {c.date}</div>
                  </div></TD>
                  <TD>{c.type||"E-mail"}</TD>
                  <TD><Badge label={c.status} type={c.status}/></TD>
                  <TD>{c.sent||"—"}</TD>
                  <TD acid>{c.sent?`${Math.round((c.open/c.sent)*100)}%`:"—"}</TD>
                  <TD>{c.sent?`${Math.round((c.click/c.sent)*100)}%`:"—"}</TD>
                  <TD b>{c.conv||"—"}</TD>
                  <TD acid>{c.rev?`R$ ${c.rev.toLocaleString("pt-BR")}`:"—"}</TD>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    );
  };

  /* ── REPORTS ─────────────────────────────────────────────────────────────  */
  const RptsPage = () => (
    <div style={{animation:"fadeUp 0.35s ease"}}>
      <SH t="Relatórios" sub="// EXPORTAÇÃO E ANÁLISE POR MÓDULO"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:14,marginBottom:18}}>
        {[
          {t:"Clientes — Visão Completa",d:"Base RFM completa com status, sazonalidade e histórico.",data:CLIENTS,f:"clientes_puket.csv"},
          {t:"Campanhas — Performance",  d:"Métricas de abertura, clique, conversão e receita.",data:CAMPS,f:"campanhas_puket.csv"},
          {t:"Inativos +90 dias",        d:"Segmento com maior potencial de reativação.",data:CLIENTS.filter(c=>c.status==="inativo"),f:"inativos_puket.csv"},
          {t:"VIP — Alto Valor",         d:"Ticket e frequência acima da média da franquia.",data:CLIENTS.filter(c=>c.seg==="VIP"),f:"vip_puket.csv"},
        ].map((r,i)=>(
          <Card key={i} sx={{display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:6}}>{r.t}</div>
              <div style={{fontSize:12,color:B.muted,fontFamily:"Syne,sans-serif",lineHeight:1.5,marginBottom:16}}>{r.d}</div>
            </div>
            <div style={{display:"flex",gap:10}}>
              <Btn onClick={()=>expCSV(r.data,r.f)}><IC n="down" s={13} c={B.black}/> EXPORTAR CSV</Btn>
              <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}}><IC n="eye" s={13} c={B.muted}/> VISUALIZAR</Btn>
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:16}}>Relatório Personalizado</div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end"}}>
          {[["MÓDULO",["Clientes","Campanhas","Sazonalidade"]],["SEGMENTO",["Todos","VIP","Regular","Em risco","Perdido"]]].map(([l,opts])=>(
            <div key={l} style={{flex:1,minWidth:140}}>
              <div style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",marginBottom:6,letterSpacing:"0.08em"}}>{l}</div>
              <Sel sx={{width:"100%"}}>{opts.map(o=><option key={o}>{o}</option>)}</Sel>
            </div>
          ))}
          {["DATA INÍCIO","DATA FIM"].map(l=>(
            <div key={l}>
              <div style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",marginBottom:6,letterSpacing:"0.08em"}}>{l}</div>
              <Inp type="date" sx={{width:"auto"}}/>
            </div>
          ))}
          <Btn sx={{flexShrink:0}}>GERAR</Btn>
        </div>
      </Card>
    </div>
  );

  /* ── AI CHAT ─────────────────────────────────────────────────────────────  */
  const AIPage = () => {
    const [inp,  setInp]  = useState("");
    const [msgs, setMsgs] = useState([
      {r:"ai",t:"neuraxIA Agent online. Base Puket SP carregada — 312 clientes, 5 períodos sazonais, 4 campanhas. Qual análise precisa?"}
    ]);
    const chatRef = useRef(null);

    const sendMsg = () => {
      if (!inp.trim()) return;
      const text = inp;
      setInp("");
      setMsgs(m=>[...m,{r:"user",t:text}]);
      const rs = [
        "Analisando padrão sazonal Puket SP... 178 clientes com compra recorrente em junho/julho identificados. Janela de acionamento recomendada: 15 mai. Produto projetado: Pijama Família + Casaco Premium. Aciono o agente de campanhas?",
        "Histórico de 5 períodos: pico inverno representa +38% de receita vs verão. Projeção Inverno 2025: R$ 125k–140k. Confiança: 87%. Base elegível para campanha de pré-aquecimento: 178 clientes.",
        "Clientes VIP (58) representam 37% do faturamento com 18% da base. Ticket médio VIP: R$ 453 vs R$ 148 base geral. Recomendo programa de acesso antecipado a lançamentos antes do inverno.",
        "2 clientes 'Perdido' com ticket histórico acima de R$ 500. Janela de recuperação estimada: 45 dias. Proposta: oferta exclusiva 15% off + sequência de 2 e-mails personalizados por produto preferido.",
      ];
      setTimeout(()=>setMsgs(m=>[...m,{r:"ai",t:rs[Math.floor(Math.random()*rs.length)]}]),750);
    };

    useEffect(()=>{chatRef.current?.scrollIntoView({behavior:"smooth"})},[msgs]);

    return (
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 150px)",animation:"fadeUp 0.35s ease"}}>
      <SH t="Análise IA" sub="// AGENTE neuraxIA · PUKET SP ONLINE"/>
      <Card sx={{flex:1,display:"flex",flexDirection:"column",padding:0,overflow:"hidden"}}>
        <div style={{padding:"10px 18px",background:B.dark,borderBottom:`1px solid ${B.border}`,
          display:"flex",gap:10,alignItems:"center"}}>
          <div style={{width:6,height:6,borderRadius:"50%",background:B.acid,
            boxShadow:`0 0 8px ${B.acid}`,animation:"glowPulse 2s infinite"}}/>
          <span style={{fontSize:10,color:B.muted,fontFamily:"Space Mono,monospace",letterSpacing:"0.06em"}}>
            AGENTE ONLINE · 8 CLIENTES NO CONTEXTO · EMBED RELEVANCE AI ATIVO
          </span>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:20,display:"flex",flexDirection:"column",gap:12}}>
          {msgs.map((m,i)=>(
            <div key={i} style={{display:"flex",justifyContent:m.r==="user"?"flex-end":"flex-start",
              animation:"fadeIn 0.3s ease"}}>
              {m.r==="ai"&&(
                <div style={{width:26,height:26,borderRadius:6,background:"rgba(200,255,0,.1)",
                  border:`1px solid rgba(200,255,0,.2)`,display:"flex",alignItems:"center",
                  justifyContent:"center",flexShrink:0,marginRight:8,marginTop:2,fontSize:10,
                  fontWeight:800,color:B.acid,fontFamily:"Syne,sans-serif"}}>IA</div>
              )}
              <div style={{maxWidth:"72%",padding:"11px 15px",
                borderRadius:m.r==="user"?"10px 10px 3px 10px":"10px 10px 10px 3px",
                background:m.r==="user"?B.acid:B.dark,
                color:m.r==="user"?B.black:B.muted,
                fontSize:13,lineHeight:1.55,fontFamily:"Syne,sans-serif",fontWeight:m.r==="user"?600:400,
                boxShadow:m.r==="user"?"0 0 16px rgba(200,255,0,.2)":"0 1px 4px rgba(0,0,0,.3)",
                border:m.r==="ai"?`1px solid ${B.border}`:"none"}}>
                {m.t}
              </div>
            </div>
          ))}
          <div ref={chatRef}/>
        </div>
        <div style={{padding:"14px 18px",borderTop:`1px solid ${B.border}`,display:"flex",gap:10}}>
          <Inp value={inp} onChange={e=>setInp(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&sendMsg()}
            placeholder="Ex: Quais clientes compraram no inverno e não voltaram em 2025?"/>
          <button className="btn-acid" onClick={sendMsg} style={{background:B.acid,border:"none",borderRadius:8,
            padding:"0 18px",cursor:"pointer",display:"flex",alignItems:"center",flexShrink:0,
            boxShadow:"0 0 16px rgba(200,255,0,.25)"}}>
            <IC n="send" s={15} c={B.black}/>
          </button>
        </div>
      </Card>
    </div>
    );
  };

  /* ── SETTINGS ────────────────────────────────────────────────────────────  */
  const CfgPage = () => {
    const MODULES = ["Dashboard","Clientes","Sazonalidade","Campanhas","Análise IA","Relatórios","Importar Dados","Redes Sociais","WhatsApp"];
    const INIT_COMPANIES = [
      { id:1, name:"Puket — SP Centro", brand:"Puket", cnpj:"12.345.678/0001-90", phone:"(11) 3322-4455",
        email:"puket.spcentro@email.com", responsible:"Carlos Mendes", address:"Rua Augusta, 1200",
        city:"São Paulo", state:"SP", cep:"01305-100", plan:"Pro", status:"ativo",
        modules:[0,1,2,3,4,5,6], relevanceUrl:"", createdAt:"Jan 2025" },
      { id:2, name:"Puket — SP Sul", brand:"Puket", cnpj:"12.345.678/0002-71", phone:"(11) 3311-2233",
        email:"puket.spsul@email.com", responsible:"Ana Ferreira", address:"Av. Santo Amaro, 4500",
        city:"São Paulo", state:"SP", cep:"04702-300", plan:"Pro", status:"ativo",
        modules:[0,1,2,3,4,5,6], relevanceUrl:"", createdAt:"Jan 2025" },
      { id:3, name:"Lez a Lez — SP", brand:"Lez a Lez", cnpj:"98.765.432/0001-10", phone:"(11) 4422-5566",
        email:"lezalez.sp@email.com", responsible:"Roberto Lins", address:"Rua Oscar Freire, 900",
        city:"São Paulo", state:"SP", cep:"01426-001", plan:"Starter", status:"inativo",
        modules:[0,1], relevanceUrl:"", createdAt:"Mar 2025" },
      { id:4, name:"Hi-Happy — SP", brand:"Hi-Happy", cnpj:"", phone:"", email:"",
        responsible:"", address:"", city:"São Paulo", state:"SP", cep:"", plan:"Starter", status:"inativo",
        modules:[], relevanceUrl:"", createdAt:"Abr 2025" },
    ];
    const INIT_USERS = [
      { id:1, name:"Ueligton Costa", email:"ueligton@neuraxia.com", role:"Admin", companies:[1,2,3,4], status:"ativo", lastLogin:"01 Mai 2025" },
      { id:2, name:"Carlos Mendes",  email:"carlos@puket.com",      role:"Gestor", companies:[1],      status:"ativo", lastLogin:"30 Abr 2025" },
      { id:3, name:"Ana Ferreira",   email:"ana@puket.com",         role:"Gestor", companies:[2],      status:"ativo", lastLogin:"29 Abr 2025" },
      { id:4, name:"Roberto Lins",   email:"roberto@lezalez.com",   role:"Operador",companies:[3],     status:"inativo",lastLogin:"15 Mar 2025" },
    ];

    const [tab,        setTab]        = useState("companies");
    const [companies,  setCompanies]  = useState(INIT_COMPANIES);
    const [users,      setUsers]      = useState(INIT_USERS);
    const [editCo,     setEditCo]     = useState(null);   // null | {} | company obj
    const [editUser,   setEditUser]   = useState(null);
    const [delConfirm, setDelConfirm] = useState(null);   // id to confirm delete
    const [saved,      setSaved]      = useState(false);

    const EMPTY_CO = { id:null,name:"",brand:"",cnpj:"",phone:"",email:"",responsible:"",
      address:"",city:"",state:"SP",cep:"",plan:"Starter",status:"ativo",modules:[],relevanceUrl:"",createdAt:"" };
    const EMPTY_USER = { id:null,name:"",email:"",role:"Operador",companies:[],status:"ativo",lastLogin:"—" };

    const saveCompany = () => {
      if (!editCo.name.trim()) return;
      if (editCo.id) {
        setCompanies(cs => cs.map(c => c.id===editCo.id ? editCo : c));
      } else {
        const newCo = { ...editCo, id: Date.now(), createdAt: new Date().toLocaleDateString("pt-BR",{month:"short",year:"numeric"}) };
        setCompanies(cs => [...cs, newCo]);
      }
      setSaved(true); setTimeout(()=>{ setSaved(false); setEditCo(null); }, 1000);
    };

    const saveUser = () => {
      if (!editUser.name.trim() || !editUser.email.trim()) return;
      if (editUser.id) {
        setUsers(us => us.map(u => u.id===editUser.id ? editUser : u));
      } else {
        setUsers(us => [...us, { ...editUser, id:Date.now(), lastLogin:"—" }]);
      }
      setSaved(true); setTimeout(()=>{ setSaved(false); setEditUser(null); }, 1000);
    };

    const deleteCompany = (id) => { setCompanies(cs=>cs.filter(c=>c.id!==id)); setDelConfirm(null); };
    const deleteUser    = (id) => { setUsers(us=>us.filter(u=>u.id!==id)); setDelConfirm(null); };

    const FldLabel = ({t,req}) => (
      <div style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",
        marginBottom:5,display:"flex",gap:5,alignItems:"center"}}>
        {t} {req&&<span style={{color:B.acid}}>*</span>}
      </div>
    );

    const Toggle = ({on,onClick}) => (
      <div onClick={onClick} style={{width:36,height:18,borderRadius:9,cursor:"pointer",transition:"background 0.2s",
        background:on?"rgba(200,255,0,.2)":B.border,position:"relative",
        ...(on&&{border:"1px solid rgba(200,255,0,.35)"})}}>
        <div style={{width:14,height:14,borderRadius:"50%",background:on?B.acid:B.dim,
          position:"absolute",top:2,left:on?20:2,transition:"left 0.2s",
          boxShadow:on?"0 0 6px rgba(200,255,0,.4)":"none"}}/>
      </div>
    );

    const TABS = [{id:"companies",label:"EMPRESAS"},{id:"users",label:"USUÁRIOS"},{id:"profile",label:"MEU PERFIL"},{id:"integrations",label:"INTEGRAÇÕES"}];

    // ── DELETE MODAL ──
    const DelModal = ({what,onConfirm}) => (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.7)",zIndex:999,
        display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}}>
        <Card sx={{maxWidth:380,width:"90%",border:`1px solid ${B.red}44`,animation:"fadeUp 0.2s ease"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
            <IC n="alert" s={18} c={B.red}/>
            <span style={{fontSize:14,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif"}}>Confirmar exclusão</span>
          </div>
          <p style={{fontSize:13,color:B.muted,fontFamily:"Syne,sans-serif",lineHeight:1.6,marginBottom:20}}>
            Tem certeza que deseja excluir <strong style={{color:B.white}}>{what}</strong>? Esta ação não pode ser desfeita.
          </p>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}} onClick={()=>setDelConfirm(null)}>CANCELAR</Btn>
            <Btn sx={{background:B.red,boxShadow:"0 0 12px rgba(255,45,85,.3)"}} onClick={onConfirm}>
              <IC n="x" s={13} c={B.white}/> EXCLUIR
            </Btn>
          </div>
        </Card>
      </div>
    );

    // ── COMPANY FORM MODAL ──
    const CoForm = () => (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.75)",zIndex:999,
        display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)",
        overflowY:"auto",padding:"20px 0"}}>
        <Card sx={{maxWidth:680,width:"95%",border:`1px solid rgba(200,255,0,.2)`,animation:"fadeUp 0.2s ease"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <div>
              <div style={{fontSize:16,fontWeight:800,color:B.white,fontFamily:"Syne,sans-serif",letterSpacing:"-0.02em"}}>
                {editCo.id ? "Editar Empresa" : "Nova Empresa"}
              </div>
              <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:2}}>
                {editCo.id ? `ID #${editCo.id}` : "PREENCHA OS DADOS DA FRANQUIA"}
              </div>
            </div>
            <button onClick={()=>setEditCo(null)} style={{background:"transparent",border:`1px solid ${B.border}`,
              borderRadius:6,padding:"6px 10px",cursor:"pointer",color:B.muted}}>
              <IC n="x" s={14} c={B.muted}/>
            </button>
          </div>

          {/* SECTION: Identificação */}
          <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.1em",
            marginBottom:12,paddingBottom:6,borderBottom:`1px solid ${B.border}`}}>IDENTIFICAÇÃO</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
            <div>
              <FldLabel t="NOME DA UNIDADE" req/>
              <Inp value={editCo.name} onChange={e=>setEditCo({...editCo,name:e.target.value})}
                placeholder="Puket — SP Centro"/>
            </div>
            <div>
              <FldLabel t="MARCA / REDE" req/>
              <Inp value={editCo.brand} onChange={e=>setEditCo({...editCo,brand:e.target.value})}
                placeholder="Puket"/>
            </div>
            <div>
              <FldLabel t="CNPJ"/>
              <Inp value={editCo.cnpj} onChange={e=>setEditCo({...editCo,cnpj:e.target.value})}
                placeholder="00.000.000/0000-00"/>
            </div>
            <div>
              <FldLabel t="RESPONSÁVEL"/>
              <Inp value={editCo.responsible} onChange={e=>setEditCo({...editCo,responsible:e.target.value})}
                placeholder="Nome do gestor"/>
            </div>
          </div>

          {/* SECTION: Contato */}
          <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.1em",
            marginBottom:12,paddingBottom:6,borderBottom:`1px solid ${B.border}`}}>CONTATO</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
            <div>
              <FldLabel t="E-MAIL"/>
              <Inp value={editCo.email} onChange={e=>setEditCo({...editCo,email:e.target.value})}
                placeholder="loja@email.com" type="email"/>
            </div>
            <div>
              <FldLabel t="TELEFONE"/>
              <Inp value={editCo.phone} onChange={e=>setEditCo({...editCo,phone:e.target.value})}
                placeholder="(11) 00000-0000"/>
            </div>
          </div>

          {/* SECTION: Endereço */}
          <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.1em",
            marginBottom:12,paddingBottom:6,borderBottom:`1px solid ${B.border}`}}>ENDEREÇO</div>
          <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:12,marginBottom:8}}>
            <div>
              <FldLabel t="LOGRADOURO"/>
              <Inp value={editCo.address} onChange={e=>setEditCo({...editCo,address:e.target.value})}
                placeholder="Rua, Avenida, número"/>
            </div>
            <div>
              <FldLabel t="CEP"/>
              <Inp value={editCo.cep} onChange={e=>setEditCo({...editCo,cep:e.target.value})}
                placeholder="00000-000"/>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:12,marginBottom:16}}>
            <div>
              <FldLabel t="CIDADE"/>
              <Inp value={editCo.city} onChange={e=>setEditCo({...editCo,city:e.target.value})}
                placeholder="São Paulo"/>
            </div>
            <div>
              <FldLabel t="ESTADO"/>
              <Sel value={editCo.state} onChange={e=>setEditCo({...editCo,state:e.target.value})} sx={{width:"100%"}}>
                {["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"].map(s=>(
                  <option key={s} value={s}>{s}</option>
                ))}
              </Sel>
            </div>
          </div>

          {/* SECTION: Plano e Status */}
          <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.1em",
            marginBottom:12,paddingBottom:6,borderBottom:`1px solid ${B.border}`}}>PLANO E STATUS</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:20}}>
            <div>
              <FldLabel t="PLANO"/>
              <Sel value={editCo.plan} onChange={e=>setEditCo({...editCo,plan:e.target.value})} sx={{width:"100%"}}>
                {["Starter","Pro","Enterprise"].map(p=><option key={p} value={p}>{p}</option>)}
              </Sel>
            </div>
            <div>
              <FldLabel t="STATUS"/>
              <Sel value={editCo.status} onChange={e=>setEditCo({...editCo,status:e.target.value})} sx={{width:"100%"}}>
                <option value="ativo">ATIVO</option>
                <option value="inativo">INATIVO</option>
              </Sel>
            </div>
            <div>
              <FldLabel t="MÓDULOS ATIVOS"/>
              <div style={{fontSize:12,color:B.acid,fontFamily:"Space Mono,monospace",fontWeight:700,
                paddingTop:10}}>{editCo.modules?.length || 0} / {MODULES.length}</div>
            </div>
          </div>

          {/* MODULES */}
          <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.1em",
            marginBottom:12,paddingBottom:6,borderBottom:`1px solid ${B.border}`}}>MÓDULOS</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:20}}>
            {MODULES.map((m,i)=>{
              const on = editCo.modules?.includes(i);
              return(
                <div key={m} onClick={()=>{
                  const mods = editCo.modules||[];
                  setEditCo({...editCo, modules: on ? mods.filter(x=>x!==i) : [...mods,i]});
                }} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                  padding:"8px 12px",borderRadius:8,cursor:"pointer",
                  background: on?"rgba(200,255,0,.06)":B.dark,
                  border:`1px solid ${on?"rgba(200,255,0,.2)":B.border}`,
                  transition:"all 0.15s"}}>
                  <span style={{fontSize:11,color:on?B.white:B.dim,fontFamily:"Syne,sans-serif"}}>{m}</span>
                  <Toggle on={on} onClick={()=>{}}/>
                </div>
              );
            })}
          </div>

          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}} onClick={()=>setEditCo(null)}>CANCELAR</Btn>
            <Btn onClick={saveCompany}>
              {saved ? <><IC n="check" s={13} c={B.black}/> SALVO!</> : <><IC n="check" s={13} c={B.black}/> SALVAR</>}
            </Btn>
          </div>
        </Card>
      </div>
    );

    // ── USER FORM MODAL ──
    const UserForm = () => (
      <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.75)",zIndex:999,
        display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}}>
        <Card sx={{maxWidth:480,width:"95%",border:`1px solid rgba(200,255,0,.2)`,animation:"fadeUp 0.2s ease"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
            <div style={{fontSize:16,fontWeight:800,color:B.white,fontFamily:"Syne,sans-serif",letterSpacing:"-0.02em"}}>
              {editUser.id ? "Editar Usuário" : "Novo Usuário"}
            </div>
            <button onClick={()=>setEditUser(null)} style={{background:"transparent",border:`1px solid ${B.border}`,
              borderRadius:6,padding:"6px 10px",cursor:"pointer"}}>
              <IC n="x" s={14} c={B.muted}/>
            </button>
          </div>
          <div style={{display:"grid",gap:12,marginBottom:20}}>
            {[["NOME COMPLETO","name","text","Nome do usuário"],["E-MAIL","email","email","usuario@email.com"]].map(([l,k,t,ph])=>(
              <div key={k}>
                <FldLabel t={l} req/>
                <Inp value={editUser[k]} onChange={e=>setEditUser({...editUser,[k]:e.target.value})}
                  placeholder={ph} type={t}/>
              </div>
            ))}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div>
                <FldLabel t="PERFIL DE ACESSO" req/>
                <Sel value={editUser.role} onChange={e=>setEditUser({...editUser,role:e.target.value})} sx={{width:"100%"}}>
                  {["Admin","Gestor","Operador"].map(r=><option key={r} value={r}>{r.toUpperCase()}</option>)}
                </Sel>
              </div>
              <div>
                <FldLabel t="STATUS"/>
                <Sel value={editUser.status} onChange={e=>setEditUser({...editUser,status:e.target.value})} sx={{width:"100%"}}>
                  <option value="ativo">ATIVO</option>
                  <option value="inativo">INATIVO</option>
                </Sel>
              </div>
            </div>
            <div>
              <FldLabel t="EMPRESAS COM ACESSO"/>
              <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:4}}>
                {companies.map(co=>{
                  const on=editUser.companies?.includes(co.id);
                  return(
                    <div key={co.id} onClick={()=>{
                      const cs=editUser.companies||[];
                      setEditUser({...editUser,companies:on?cs.filter(x=>x!==co.id):[...cs,co.id]});
                    }} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                      padding:"8px 12px",borderRadius:7,cursor:"pointer",
                      background:on?"rgba(200,255,0,.06)":B.dark,
                      border:`1px solid ${on?"rgba(200,255,0,.2)":B.border}`,transition:"all 0.15s"}}>
                      <span style={{fontSize:12,color:on?B.white:B.dim,fontFamily:"Syne,sans-serif"}}>{co.name}</span>
                      <Toggle on={on} onClick={()=>{}}/>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{background:"rgba(59,130,246,.06)",border:"1px solid rgba(59,130,246,.2)",
              borderRadius:8,padding:"10px 14px"}}>
              <div style={{fontSize:9.5,color:B.blue,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",marginBottom:4}}>
                NÍVEIS DE ACESSO
              </div>
              <div style={{fontSize:11,color:B.muted,fontFamily:"Syne,sans-serif",lineHeight:1.6}}>
                <strong style={{color:B.white}}>Admin</strong> — acesso total a todas as empresas e configurações<br/>
                <strong style={{color:B.white}}>Gestor</strong> — visualiza e edita dados das empresas vinculadas<br/>
                <strong style={{color:B.white}}>Operador</strong> — apenas visualiza, sem acesso a financeiro e config
              </div>
            </div>
          </div>
          <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
            <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}} onClick={()=>setEditUser(null)}>CANCELAR</Btn>
            <Btn onClick={saveUser}>
              {saved ? <><IC n="check" s={13} c={B.black}/> SALVO!</> : <><IC n="check" s={13} c={B.black}/> SALVAR</>}
            </Btn>
          </div>
        </Card>
      </div>
    );

    return (
      <div style={{animation:"fadeUp 0.35s ease"}}>
        {/* MODALS */}
        {editCo   && CoForm()}
        {editUser && UserForm()}
        {delConfirm?.type==="company" && DelModal({what:delConfirm.name, onConfirm:()=>deleteCompany(delConfirm.id)})}
        {delConfirm?.type==="user"    && DelModal({what:delConfirm.name, onConfirm:()=>deleteUser(delConfirm.id)})}

        <SH t="Configurações" sub="// EMPRESAS · USUÁRIOS · INTEGRAÇÕES · PERFIL"/>

        {/* TAB BAR */}
        <div style={{display:"flex",gap:0,marginBottom:20,borderBottom:`1px solid ${B.border}`}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              background:"transparent",border:"none",cursor:"pointer",
              padding:"10px 18px",fontSize:10,fontWeight:700,
              fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",
              color:tab===t.id?B.acid:B.dim,transition:"color 0.15s",
              borderBottom:tab===t.id?`2px solid ${B.acid}`:"2px solid transparent",
              marginBottom:-1,
            }}>{t.label}</button>
          ))}
        </div>

        {/* ── TAB: COMPANIES ── */}
        {tab==="companies" && (
          <div>
            <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}>
              <Btn onClick={()=>setEditCo(EMPTY_CO)}><IC n="plus" s={13} c={B.black}/> NOVA EMPRESA</Btn>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {companies.map(co=>(
                <Card key={co.id} sx={{padding:0,overflow:"visible"}}>
                  {/* HEADER ROW */}
                  <div style={{display:"flex",alignItems:"center",gap:14,padding:"16px 18px",
                    borderBottom:`1px solid ${B.border}`}}>
                    <div style={{width:40,height:40,borderRadius:8,background:"rgba(200,255,0,.08)",
                      border:`1px solid rgba(200,255,0,.2)`,display:"flex",alignItems:"center",
                      justifyContent:"center",fontSize:13,fontWeight:800,color:B.acid,
                      fontFamily:"Syne,sans-serif",flexShrink:0}}>
                      {co.brand?.slice(0,2).toUpperCase()||"??"}
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:14,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif"}}>{co.name}</div>
                      <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:2}}>
                        {co.cnpj||"CNPJ não informado"} · {co.modules?.length||0} módulos · {co.createdAt}
                      </div>
                    </div>
                    <Badge label={co.plan} type={co.plan==="Pro"?"VIP":co.plan==="Enterprise"?"ativo":"Regular"}/>
                    <Badge label={co.status} type={co.status}/>
                    <div style={{display:"flex",gap:8}}>
                      <button onClick={()=>setEditCo({...co})}
                        style={{background:"transparent",border:`1px solid ${B.borderL}`,
                          borderRadius:6,padding:"6px 12px",cursor:"pointer",
                          fontSize:10,color:B.muted,fontFamily:"Space Mono,monospace",
                          display:"flex",alignItems:"center",gap:5}}>
                        EDITAR
                      </button>
                      <button onClick={()=>setDelConfirm({type:"company",id:co.id,name:co.name})}
                        style={{background:"transparent",border:`1px solid rgba(255,45,85,.25)`,
                          borderRadius:6,padding:"6px 10px",cursor:"pointer",color:B.red}}>
                        <IC n="x" s={12} c={B.red}/>
                      </button>
                    </div>
                  </div>

                  {/* DETAILS GRID */}
                  <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:0}}>
                    {[
                      ["RESPONSÁVEL",  co.responsible||"—"],
                      ["E-MAIL",        co.email||"—"],
                      ["TELEFONE",      co.phone||"—"],
                      ["ENDEREÇO",      co.address ? `${co.address}, ${co.city}/${co.state}` : "—"],
                    ].map(([l,v],i)=>(
                      <div key={l} style={{padding:"12px 18px",
                        borderRight:i<3?`1px solid ${B.border}`:"none"}}>
                        <div style={{fontSize:9,color:B.dim,fontFamily:"Space Mono,monospace",
                          letterSpacing:"0.08em",marginBottom:3}}>{l}</div>
                        <div style={{fontSize:12,color:B.white,fontFamily:"Syne,sans-serif",
                          overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{v}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB: USERS ── */}
        {tab==="users" && (
          <div>
            <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}>
              <Btn onClick={()=>setEditUser(EMPTY_USER)}><IC n="plus" s={13} c={B.black}/> NOVO USUÁRIO</Btn>
            </div>
            <Card sx={{padding:0,overflow:"hidden"}}>
              <table style={{width:"100%",borderCollapse:"collapse"}}>
                <thead><tr>{["Usuário","Perfil","Empresas","Status","Último acesso",""].map(h=>(
                  <th key={h} style={{padding:"10px 14px",fontSize:9.5,color:B.dim,fontWeight:700,
                    textAlign:"left",fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",
                    background:B.dark,borderBottom:`1px solid ${B.border}`}}>{h}</th>
                ))}</tr></thead>
                <tbody>
                  {users.map(u=>(
                    <tr key={u.id} className="row-h" style={{transition:"background 0.1s"}}>
                      <td style={{padding:"12px 14px",borderBottom:`1px solid ${B.border}`}}>
                        <div style={{display:"flex",alignItems:"center",gap:10}}>
                          <div style={{width:32,height:32,borderRadius:6,background:"rgba(200,255,0,.08)",
                            border:`1px solid rgba(200,255,0,.18)`,display:"flex",alignItems:"center",
                            justifyContent:"center",fontSize:11,fontWeight:800,color:B.acid,fontFamily:"Syne,sans-serif"}}>
                            {u.name.split(" ").map(x=>x[0]).slice(0,2).join("")}
                          </div>
                          <div>
                            <div style={{fontSize:13,fontWeight:600,color:B.white,fontFamily:"Syne,sans-serif"}}>{u.name}</div>
                            <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace"}}>{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{padding:"12px 14px",borderBottom:`1px solid ${B.border}`}}>
                        <Badge label={u.role} type={u.role==="Admin"?"VIP":u.role==="Gestor"?"Regular":"Em risco"}/>
                      </td>
                      <td style={{padding:"12px 14px",fontSize:12,color:B.muted,fontFamily:"Syne,sans-serif",
                        borderBottom:`1px solid ${B.border}`}}>
                        {u.companies.length} empresa{u.companies.length!==1?"s":""}
                      </td>
                      <td style={{padding:"12px 14px",borderBottom:`1px solid ${B.border}`}}>
                        <Badge label={u.status} type={u.status}/>
                      </td>
                      <td style={{padding:"12px 14px",fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",
                        borderBottom:`1px solid ${B.border}`}}>{u.lastLogin}</td>
                      <td style={{padding:"12px 14px",borderBottom:`1px solid ${B.border}`}}>
                        <div style={{display:"flex",gap:8}}>
                          <button onClick={()=>setEditUser({...u})}
                            style={{background:"transparent",border:`1px solid ${B.borderL}`,
                              borderRadius:6,padding:"5px 10px",cursor:"pointer",
                              fontSize:9,color:B.muted,fontFamily:"Space Mono,monospace",display:"flex",alignItems:"center",gap:4}}>
                            EDITAR
                          </button>
                          <button onClick={()=>setDelConfirm({type:"user",id:u.id,name:u.name})}
                            style={{background:"transparent",border:`1px solid rgba(255,45,85,.25)`,
                              borderRadius:6,padding:"5px 8px",cursor:"pointer",color:B.red}}>
                            <IC n="x" s={11} c={B.red}/>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
            <Card sx={{marginTop:14,background:"rgba(59,130,246,.04)",border:`1px solid rgba(59,130,246,.15)`}}>
              <div style={{fontSize:9.5,color:B.blue,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",marginBottom:10}}>
                MATRIZ DE PERMISSÕES
              </div>
              <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:0}}>
                {[["FUNCIONALIDADE","ADMIN","GESTOR","OPERADOR"],
                  ["Dashboard","✓","✓","✓"],["Clientes","✓","✓","✓ (só leitura)"],
                  ["Campanhas","✓","✓","—"],["Relatórios","✓","✓","—"],
                  ["Importar Dados","✓","✓","—"],["Análise IA","✓","✓","✓"],
                  ["Configurações","✓","—","—"],["Usuários","✓","—","—"],
                ].map((row,i)=>(
                  row.map((cell,j)=>(
                    <div key={`${i}-${j}`} style={{padding:"8px 12px",
                      borderBottom:`1px solid ${B.border}`,
                      borderRight:j<3?`1px solid ${B.border}`:"none",
                      fontSize: i===0?9:12,
                      fontFamily: i===0?"Space Mono,monospace":"Syne,sans-serif",
                      fontWeight: i===0||j===0?700:400,
                      color: i===0?B.blue:j===0?B.white:cell==="✓"?B.green:cell==="—"?B.dim:B.muted,
                      letterSpacing:i===0?"0.06em":0,
                      background: i===0?B.dark:"transparent",
                    }}>{cell}</div>
                  ))
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* ── TAB: PROFILE ── */}
        {tab==="profile" && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1.5fr",gap:14}}>
            <Card>
              <div style={{textAlign:"center",padding:"8px 0 16px"}}>
                <div style={{width:72,height:72,borderRadius:12,background:"rgba(200,255,0,.1)",
                  border:`2px solid rgba(200,255,0,.3)`,display:"flex",alignItems:"center",
                  justifyContent:"center",margin:"0 auto 12px",fontSize:24,fontWeight:800,
                  color:B.acid,fontFamily:"Syne,sans-serif",
                  boxShadow:"0 0 20px rgba(200,255,0,.15)"}}>UC</div>
                <div style={{fontSize:16,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif"}}>Ueligton Costa</div>
                <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:3}}>ueligton@neuraxia.com</div>
                <div style={{marginTop:10}}><Badge label="Admin" type="VIP"/></div>
              </div>
              <hr style={{border:"none",borderTop:`1px solid ${B.border}`,margin:"0 0 14px"}}/>
              {[["Plano","Enterprise"],["Empresas","4 franquias"],["Usuários","4 ativos"],["Membro desde","Jan 2025"]].map(([l,v])=>(
                <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",
                  borderBottom:`1px solid ${B.border}`}}>
                  <span style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.06em"}}>{l}</span>
                  <span style={{fontSize:12,fontWeight:700,color:B.acid,fontFamily:"Syne,sans-serif"}}>{v}</span>
                </div>
              ))}
            </Card>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <Card>
                <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.1em",
                  marginBottom:14}}>DADOS PESSOAIS</div>
                <div style={{display:"grid",gap:12}}>
                  {[["NOME COMPLETO","Ueligton Costa"],["E-MAIL","ueligton@neuraxia.com"],["TELEFONE","(11) 99999-0000"]].map(([l,v])=>(
                    <div key={l}>
                      <FldLabel t={l}/>
                      <Inp defaultValue={v}/>
                    </div>
                  ))}
                </div>
                <Btn sx={{marginTop:14}}><IC n="check" s={13} c={B.black}/> SALVAR ALTERAÇÕES</Btn>
              </Card>
              <Card>
                <div style={{fontSize:9.5,color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.1em",
                  marginBottom:14}}>ALTERAR SENHA</div>
                <div style={{display:"grid",gap:12}}>
                  {["SENHA ATUAL","NOVA SENHA","CONFIRMAR NOVA SENHA"].map(l=>(
                    <div key={l}>
                      <FldLabel t={l}/>
                      <Inp type="password" placeholder="••••••••"/>
                    </div>
                  ))}
                </div>
                <Btn sx={{marginTop:14}}><IC n="check" s={13} c={B.black}/> ATUALIZAR SENHA</Btn>
              </Card>
            </div>
          </div>
        )}

        {/* ── TAB: INTEGRATIONS ── */}
        {tab==="integrations" && (
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {[
              { name:"Relevance AI", desc:"Embed dos agentes de análise e automação", status:"pendente", color:B.blue,
                field:"URL do Agente", placeholder:"https://app.relevanceai.com/agents/embed/..." },
              { name:"Base44", desc:"Autenticação e banco de dados da plataforma", status:"ativo", color:B.green,
                field:"App ID", placeholder:"base44-app-xxxxxxxx" },
              { name:"SendGrid / Resend", desc:"Disparo de e-mails de campanhas", status:"pendente", color:B.amber,
                field:"API Key", placeholder:"SG.xxxxxxxxxxxxxxxxxxxx" },
              { name:"Meta Graph API", desc:"Redes sociais — Instagram e Facebook (Fase 2)", status:"inativo", color:B.muted,
                field:"Token de Acesso", placeholder:"Disponível na Fase 2" },
              { name:"WhatsApp Business", desc:"Mensagens automatizadas via BSP (Fase 2)", status:"inativo", color:B.muted,
                field:"API Key BSP", placeholder:"Disponível na Fase 2" },
            ].map((int,i)=>(
              <Card key={i} sx={{opacity:int.status==="inativo"?0.55:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:8,height:8,borderRadius:"50%",background:int.color,
                      boxShadow:int.status==="ativo"?`0 0 8px ${int.color}`:"none"}}/>
                    <div>
                      <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif"}}>{int.name}</div>
                      <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:1}}>{int.desc}</div>
                    </div>
                  </div>
                  <Badge label={int.status} type={int.status==="ativo"?"ativo":int.status==="pendente"?"Em risco":"inativo"}/>
                </div>
                {int.status!=="inativo" && (
                  <div style={{display:"flex",gap:10}}>
                    <Inp placeholder={int.placeholder} type={int.field.includes("Key")?"password":"text"}
                      sx={{opacity: int.status==="inativo"?0.4:1}}
                      disabled={int.status==="inativo"}/>
                    <Btn sx={{flexShrink:0}} v={int.status==="inativo"?"ghost":"acid"}
                      onClick={()=>{}}>SALVAR</Btn>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  };

  /* ── IMPORT PAGE ─────────────────────────────────────────────────────────  */
  const ImportPage = () => {
    // CSV parser
    const parseCSV = (text) => {
      const lines = text.trim().split("\n");
      const headers = lines[0].split(",").map(h => h.replace(/"/g,"").trim());
      const rows = lines.slice(1, 8).map(l =>
        l.split(",").map(v => v.replace(/"/g,"").trim())
      );
      return { headers, rows };
    };

    const handleFile = (f) => {
      if (!f) return;
      setImportFile(f);
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const { headers, rows } = parseCSV(e.target.result);
          setImportHeaders(headers);
          setImportRows(rows);
          // Auto-map known columns
          const autoMap = {};
          const known = {
            nome:"name", name:"name", cliente:"name",
            email:"email", "e-mail":"email",
            telefone:"phone", phone:"phone", celular:"phone",
            cpf:"cpf",
            cidade:"city", city:"city",
            "última compra":"lastBuy", "data compra":"lastBuy", "dt_compra":"lastBuy",
            "total gasto":"total", "valor total":"total", "total":"total",
            "qtd compras":"buys", "compras":"buys", "pedidos":"buys",
            "segmento":"seg", "segment":"seg",
          };
          headers.forEach(h => {
            const k = known[h.toLowerCase()];
            if (k) autoMap[h] = k;
          });
          setImportMapping(autoMap);
          setImportStep(1);
        } catch {
          setImportStep(1);
          setImportHeaders(["coluna_1","coluna_2","coluna_3"]);
          setImportRows([["—","—","—"]]);
        }
      };
      reader.readAsText(f);
    };

    const handleDrop = (e) => {
      e.preventDefault(); setImportDrag(false);
      const f = e.dataTransfer.files[0];
      if (f) handleFile(f);
    };

    const finishImport = () => {
      const newEntry = {
        id: importHistory.length + 1,
        file: importFile?.name || "importacao.csv",
        rows: importRows.length,
        date: new Date().toLocaleDateString("pt-BR", {day:"2-digit",month:"short",year:"numeric"}),
        status: "ok",
        source: "Upload Manual",
      };
      setImportHistory(h => [newEntry, ...h]);
      setImportStep(3);
    };

    const reset = () => {
      setImportStep(0); setImportFile(null);
      setImportRows([]); setImportHeaders([]); setImportMapping({});
    };

    const TARGET_FIELDS = [
      {k:"name",  label:"Nome do Cliente",   req:true},
      {k:"email", label:"E-mail",            req:true},
      {k:"phone", label:"Telefone",          req:false},
      {k:"cpf",   label:"CPF",               req:false},
      {k:"city",  label:"Cidade",            req:false},
      {k:"lastBuy",label:"Última Compra",    req:false},
      {k:"total", label:"Total Gasto (R$)",  req:false},
      {k:"buys",  label:"Nº de Pedidos",     req:false},
      {k:"seg",   label:"Segmento",          req:false},
    ];

    const STEPS = ["Upload","Preview","Mapeamento","Concluído"];

    return (
      <div style={{animation:"fadeUp 0.35s ease"}}>
        <SH t="Importar Dados" sub="// FASE 1 · UPLOAD MANUAL CSV / XLSX"/>

        {/* STEP INDICATOR */}
        <div style={{display:"flex",alignItems:"center",gap:0,marginBottom:28}}>
          {STEPS.map((s,i) => (
            <div key={i} style={{display:"flex",alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",
                  justifyContent:"center",fontSize:11,fontWeight:700,fontFamily:"Space Mono,monospace",
                  background: importStep>i ? B.acid : importStep===i ? "rgba(200,255,0,.15)" : B.border,
                  color: importStep>i ? B.black : importStep===i ? B.acid : B.dim,
                  border: importStep===i ? `1.5px solid ${B.acid}` : "none",
                  boxShadow: importStep===i ? `0 0 10px rgba(200,255,0,.3)` : "none",
                }}>
                  {importStep>i ? <IC n="check" s={12} c={B.black}/> : i+1}
                </div>
                <span style={{fontSize:11,fontFamily:"Space Mono,monospace",letterSpacing:"0.04em",
                  color: importStep>=i ? B.white : B.dim, whiteSpace:"nowrap"}}>{s.toUpperCase()}</span>
              </div>
              {i < STEPS.length-1 && (
                <div style={{width:40,height:1,background: importStep>i ? B.acid : B.border,
                  margin:"0 12px",flexShrink:0}}/>
              )}
            </div>
          ))}
        </div>

        {/* ── STEP 0: UPLOAD ── */}
        {importStep === 0 && (
          <div>
            {/* DRAG & DROP ZONE */}
            <div
              onDragOver={e=>{e.preventDefault();setImportDrag(true)}}
              onDragLeave={()=>setImportDrag(false)}
              onDrop={handleDrop}
              onClick={()=>fileRef.current?.click()}
              style={{
                border:`2px dashed ${importDrag ? B.acid : B.borderL}`,
                borderRadius:12, padding:"48px 24px",
                display:"flex", flexDirection:"column", alignItems:"center", gap:16,
                cursor:"pointer", transition:"all 0.2s",
                background: importDrag ? "rgba(200,255,0,.04)" : B.gray,
                boxShadow: importDrag ? `0 0 30px rgba(200,255,0,.1)` : "none",
                marginBottom:20,
              }}>
              <div style={{width:56,height:56,borderRadius:12,background:"rgba(200,255,0,.1)",
                border:`1px solid rgba(200,255,0,.25)`,display:"flex",alignItems:"center",
                justifyContent:"center"}}>
                <IC n="upload" s={24} c={B.acid}/>
              </div>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:16,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:6}}>
                  Arraste o arquivo aqui ou clique para selecionar
                </div>
                <div style={{fontSize:12,color:B.muted,fontFamily:"Space Mono,monospace",letterSpacing:"0.04em"}}>
                  CSV · XLSX · XLS · TXT · máx. 50MB
                </div>
              </div>
              <Btn><IC n="upload" s={13} c={B.black}/> SELECIONAR ARQUIVO</Btn>
              <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls,.txt"
                style={{display:"none"}} onChange={e=>handleFile(e.target.files[0])}/>
            </div>

            {/* TEMPLATE DOWNLOAD + DICAS */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              <Card>
                <div style={{fontSize:12,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:8,
                  display:"flex",alignItems:"center",gap:8}}>
                  <IC n="file" s={14} c={B.acid}/> Template Recomendado
                </div>
                <p style={{fontSize:12,color:B.muted,fontFamily:"Syne,sans-serif",lineHeight:1.6,marginBottom:14}}>
                  Baixe o template CSV padrão neuraxIA para garantir o mapeamento automático das colunas.
                </p>
                <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}}
                  onClick={()=>{
                    const h="nome,email,telefone,cpf,cidade,ultima_compra,total_gasto,qtd_compras,segmento";
                    const ex="Maria Silva,maria@email.com,(11)99999-0000,000.000.000-00,São Paulo,2025-03-15,1200,4,Regular";
                    const a=document.createElement("a");
                    a.href=URL.createObjectURL(new Blob([h+"\n"+ex],{type:"text/csv"}));
                    a.download="template_neuraxia.csv"; a.click();
                  }}>
                  <IC n="down" s={13} c={B.muted}/> BAIXAR TEMPLATE
                </Btn>
              </Card>
              <Card>
                <div style={{fontSize:12,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif",marginBottom:8,
                  display:"flex",alignItems:"center",gap:8}}>
                  <IC n="alert" s={14} c={B.amber}/> Atenção antes de importar
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:6}}>
                  {[
                    "Primeira linha deve ser o cabeçalho",
                    "Datas no formato AAAA-MM-DD ou DD/MM/AAAA",
                    "Valores monetários sem R$ (apenas números)",
                    "Encoding recomendado: UTF-8",
                  ].map((d,i) => (
                    <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                      <div style={{width:4,height:4,borderRadius:"50%",background:B.amber,
                        flexShrink:0,marginTop:5}}/>
                      <span style={{fontSize:11,color:B.muted,fontFamily:"Syne,sans-serif",lineHeight:1.4}}>{d}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* ── STEP 1: PREVIEW ── */}
        {importStep === 1 && (
          <div>
            <Card sx={{marginBottom:14,padding:"14px 18px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:34,height:34,borderRadius:8,background:"rgba(200,255,0,.1)",
                    border:`1px solid rgba(200,255,0,.2)`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <IC n="file" s={16} c={B.acid}/>
                  </div>
                  <div>
                    <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif"}}>
                      {importFile?.name || "arquivo.csv"}
                    </div>
                    <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:2}}>
                      {importHeaders.length} COLUNAS · {importRows.length}+ LINHAS DETECTADAS
                    </div>
                  </div>
                </div>
                <div style={{display:"flex",gap:10}}>
                  <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}} onClick={reset}>
                    <IC n="x" s={13} c={B.muted}/> CANCELAR
                  </Btn>
                  <Btn onClick={()=>setImportStep(2)}>CONTINUAR →</Btn>
                </div>
              </div>
            </Card>

            <Card sx={{padding:0,overflow:"hidden",marginBottom:14}}>
              <div style={{padding:"10px 16px",background:B.dark,borderBottom:`1px solid ${B.border}`,
                fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em"}}>
                PREVIEW — PRIMEIRAS {importRows.length} LINHAS
              </div>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",minWidth:600}}>
                  <thead>
                    <tr>{importHeaders.map(h=>(
                      <th key={h} style={{padding:"10px 14px",fontSize:9.5,color:B.acid,fontWeight:700,
                        textAlign:"left",fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",
                        background:B.dark,borderBottom:`1px solid ${B.border}`,whiteSpace:"nowrap"}}>
                        {h.toUpperCase()}
                      </th>
                    ))}</tr>
                  </thead>
                  <tbody>
                    {importRows.map((row,i)=>(
                      <tr key={i} className="row-h" style={{transition:"background 0.1s"}}>
                        {row.map((cell,j)=>(
                          <td key={j} style={{padding:"11px 14px",fontSize:12,color:B.muted,
                            fontFamily:"Syne,sans-serif",borderBottom:`1px solid ${B.border}`,
                            maxWidth:180,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                            {cell || <span style={{color:B.dim,fontStyle:"italic"}}>vazio</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* ── STEP 2: MAPPING ── */}
        {importStep === 2 && (
          <div>
            <Card sx={{marginBottom:14,padding:"14px 18px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontSize:13,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif"}}>
                    Mapeamento de Colunas
                  </div>
                  <div style={{fontSize:10,color:B.dim,fontFamily:"Space Mono,monospace",marginTop:2}}>
                    RELACIONE AS COLUNAS DO SEU ARQUIVO COM OS CAMPOS DO SISTEMA
                  </div>
                </div>
                <div style={{display:"flex",gap:10}}>
                  <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}} onClick={()=>setImportStep(1)}>
                    ← VOLTAR
                  </Btn>
                  <Btn onClick={finishImport}><IC n="check" s={13} c={B.black}/> IMPORTAR AGORA</Btn>
                </div>
              </div>
            </Card>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              {TARGET_FIELDS.map(field => (
                <Card key={field.k} sx={{padding:"14px 16px",
                  border: importMapping[Object.keys(importMapping).find(k=>importMapping[k]===field.k)]
                    ? `1px solid rgba(200,255,0,.25)` : `1px solid ${B.border}`
                }}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                    <div>
                      <div style={{fontSize:12,fontWeight:700,color:B.white,fontFamily:"Syne,sans-serif"}}>
                        {field.label}
                      </div>
                      {field.req && (
                        <span style={{fontSize:9,color:B.acid,fontFamily:"Space Mono,monospace",letterSpacing:"0.06em"}}>
                          OBRIGATÓRIO
                        </span>
                      )}
                    </div>
                    {Object.keys(importMapping).find(k=>importMapping[k]===field.k) && (
                      <div style={{width:18,height:18,borderRadius:"50%",background:"rgba(200,255,0,.15)",
                        display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <IC n="check" s={11} c={B.acid}/>
                      </div>
                    )}
                  </div>
                  <select
                    value={Object.keys(importMapping).find(k=>importMapping[k]===field.k) || ""}
                    onChange={e=>{
                      const newMap = {...importMapping};
                      // Remove previous mapping for this field
                      Object.keys(newMap).forEach(k=>{ if(newMap[k]===field.k) delete newMap[k]; });
                      if (e.target.value) newMap[e.target.value] = field.k;
                      setImportMapping(newMap);
                    }}
                    style={{width:"100%",fontFamily:"Syne,sans-serif",fontSize:12,
                      border:`1px solid ${B.borderL}`,borderRadius:7,padding:"8px 12px",
                      background:B.dark,color:B.white,cursor:"pointer"}}>
                    <option value="">— Não mapear —</option>
                    {importHeaders.map(h=>(
                      <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                </Card>
              ))}
            </div>

            {/* MAPPING SUMMARY */}
            <Card sx={{marginTop:14,border:`1px solid rgba(200,255,0,.15)`,background:"rgba(200,255,0,.02)"}}>
              <div style={{fontSize:11,fontWeight:700,color:B.acid,fontFamily:"Space Mono,monospace",
                letterSpacing:"0.06em",marginBottom:10}}>RESUMO DO MAPEAMENTO</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                {Object.keys(importMapping).length === 0 ? (
                  <span style={{fontSize:12,color:B.dim,fontFamily:"Syne,sans-serif"}}>Nenhuma coluna mapeada ainda.</span>
                ) : Object.entries(importMapping).map(([src,tgt])=>(
                  <div key={src} style={{display:"flex",alignItems:"center",gap:6,
                    background:"rgba(200,255,0,.06)",border:`1px solid rgba(200,255,0,.15)`,
                    borderRadius:6,padding:"4px 10px",fontSize:11,fontFamily:"Space Mono,monospace"}}>
                    <span style={{color:B.muted}}>{src}</span>
                    <span style={{color:B.dim}}>→</span>
                    <span style={{color:B.acid,fontWeight:700}}>{tgt}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* ── STEP 3: SUCCESS ── */}
        {importStep === 3 && (
          <Card sx={{textAlign:"center",padding:"48px 24px",border:`1px solid rgba(200,255,0,.2)`,
            background:"rgba(200,255,0,.02)"}}>
            <div style={{width:64,height:64,borderRadius:"50%",background:"rgba(200,255,0,.12)",
              border:`1.5px solid rgba(200,255,0,.3)`,display:"flex",alignItems:"center",
              justifyContent:"center",margin:"0 auto 20px",
              boxShadow:"0 0 24px rgba(200,255,0,.15)"}}>
              <IC n="check" s={28} c={B.acid}/>
            </div>
            <div style={{fontSize:20,fontWeight:800,color:B.white,fontFamily:"Syne,sans-serif",
              letterSpacing:"-0.03em",marginBottom:8}}>Importação Concluída</div>
            <div style={{fontSize:13,color:B.muted,fontFamily:"Syne,sans-serif",marginBottom:24,lineHeight:1.6}}>
              {importFile?.name || "arquivo.csv"} processado com sucesso.<br/>
              Os dados já estão disponíveis para análise pelos agentes neuraxIA.
            </div>
            <div style={{display:"flex",gap:12,justifyContent:"center"}}>
              <Btn onClick={reset}><IC n="upload" s={13} c={B.black}/> NOVA IMPORTAÇÃO</Btn>
              <Btn v="ghost" sx={{border:`1px solid ${B.borderL}`,color:B.muted}}
                onClick={()=>setPage("clts")}>VER CLIENTES →</Btn>
            </div>
          </Card>
        )}

        {/* IMPORT HISTORY */}
        {importStep < 3 && (
          <Card sx={{marginTop:20,padding:0,overflow:"hidden"}}>
            <div style={{padding:"12px 16px",background:B.dark,borderBottom:`1px solid ${B.border}`,
              display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.08em"}}>
                HISTÓRICO DE IMPORTAÇÕES
              </span>
              <span style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace"}}>
                {importHistory.length} ARQUIVOS
              </span>
            </div>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead>
                <tr>{["Arquivo","Linhas","Fonte","Data","Status",""].map(h=>(
                  <th key={h} style={{padding:"9px 14px",fontSize:9.5,color:B.dim,fontWeight:700,
                    textAlign:"left",fontFamily:"Space Mono,monospace",letterSpacing:"0.08em",
                    background:B.dark,borderBottom:`1px solid ${B.border}`}}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {importHistory.map(h=>(
                  <tr key={h.id} className="row-h" style={{transition:"background 0.1s"}}>
                    <td style={{padding:"11px 14px",fontFamily:"Syne,sans-serif",fontSize:12,
                      color:B.white,fontWeight:600,borderBottom:`1px solid ${B.border}`}}>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        <IC n="file" s={13} c={B.muted}/>
                        {h.file}
                      </div>
                    </td>
                    <td style={{padding:"11px 14px",fontFamily:"Space Mono,monospace",fontSize:11,
                      color:B.acid,fontWeight:700,borderBottom:`1px solid ${B.border}`}}>{h.rows}</td>
                    <td style={{padding:"11px 14px",fontFamily:"Syne,sans-serif",fontSize:12,
                      color:B.muted,borderBottom:`1px solid ${B.border}`}}>{h.source}</td>
                    <td style={{padding:"11px 14px",fontFamily:"Space Mono,monospace",fontSize:10,
                      color:B.dim,borderBottom:`1px solid ${B.border}`}}>{h.date}</td>
                    <td style={{padding:"11px 14px",borderBottom:`1px solid ${B.border}`}}>
                      {h.status==="ok"
                        ? <Badge label="OK" type="ativo"/>
                        : <Badge label="ATENÇÃO" type="Em risco"/>}
                    </td>
                    <td style={{padding:"11px 14px",borderBottom:`1px solid ${B.border}`}}>
                      <button className="btn-ghost" style={{background:"transparent",
                        border:`1px solid ${B.border}`,borderRadius:6,padding:"4px 10px",
                        cursor:"pointer",display:"flex",alignItems:"center",gap:4,
                        fontSize:9,color:B.dim,fontFamily:"Space Mono,monospace"}}>
                        <IC n="refresh" s={11} c={B.dim}/> RE-IMPORTAR
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    );
  };

  const PAGES = {
    dash:<DashPage/>,clts:<CltsPage/>,detail:<DetailPage/>,
    season:<SeasonPage/>,camps:<CampsPage/>,rpts:<RptsPage/>,
    ai:<AIPage/>,import:<ImportPage/>,cfg:<CfgPage/>,
  };

  /* ── RENDER ──────────────────────────────────────────────────────────────  */
  return (
    <div className="grain" style={{display:"flex",flexDirection:"column",minHeight:"100vh",
      background:B.black,fontFamily:"Syne,sans-serif",color:B.white}}>
      <FontLoader/>

      {/* ── HEADER ── */}
      <header style={{height:56,display:"flex",alignItems:"center",padding:"0 18px",
        justifyContent:"space-between",position:"sticky",top:0,zIndex:200,
        background:"rgba(10,10,11,.92)",backdropFilter:"blur(16px)",
        borderBottom:`1px solid rgba(200,255,0,.08)`,
        boxShadow:"0 2px 20px rgba(0,0,0,.5)"}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <button onClick={()=>setSlim(!slim)} style={{background:"rgba(255,255,255,.05)",
            border:`1px solid ${B.border}`,borderRadius:6,width:30,height:30,cursor:"pointer",
            display:"flex",alignItems:"center",justifyContent:"center"}}>
            <IC n="menu" s={14} c={B.muted}/>
          </button>

          {/* LOGO NEURAXIA */}
          <div style={{display:"flex",alignItems:"baseline",gap:0,fontFamily:"Syne,sans-serif",fontWeight:800,
            fontSize:20,letterSpacing:"-0.05em",lineHeight:1}}>
            <span style={{color:B.white}}>neurax</span>
            <span style={{color:B.acid}}>IA</span>
          </div>

          <div style={{width:1,height:14,background:B.border}}/>
          <span style={{fontSize:9.5,color:B.dim,fontFamily:"Space Mono,monospace",
            letterSpacing:"0.1em",textTransform:"uppercase"}}>Retail Intelligence</span>
        </div>

        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{background:"rgba(200,255,0,.06)",border:`1px solid rgba(200,255,0,.15)`,
            borderRadius:6,padding:"5px 12px",display:"flex",alignItems:"center",gap:6,cursor:"pointer"}}>
            <IC n="build" s={11} c={B.acid}/>
            <span style={{fontSize:10,color:B.acid,fontWeight:700,fontFamily:"Space Mono,monospace",
              letterSpacing:"0.06em"}}>PUKET SP</span>
          </div>
          <div style={{position:"relative",cursor:"pointer"}}>
            <IC n="bell" s={17} c={B.muted}/>
            <div style={{position:"absolute",top:-2,right:-2,width:6,height:6,borderRadius:"50%",
              background:B.acid,boxShadow:`0 0 6px ${B.acid}`}}/>
          </div>
          <div style={{width:30,height:30,borderRadius:6,background:"rgba(200,255,0,.1)",
            border:`1px solid rgba(200,255,0,.2)`,display:"flex",alignItems:"center",
            justifyContent:"center",cursor:"pointer",fontSize:10,fontWeight:800,color:B.acid}}>UC</div>
        </div>
      </header>

      <div style={{display:"flex",flex:1,overflow:"hidden"}}>
        {/* ── SIDEBAR ── */}
        <nav style={{width:slim?56:200,background:B.dark,borderRight:`1px solid ${B.border}`,
          display:"flex",flexDirection:"column",padding:"14px 8px",
          transition:"width 0.2s cubic-bezier(0.4,0,0.2,1)",overflow:"hidden",flexShrink:0}}>

          {/* NX icon when slim */}
          {slim && (
            <div style={{width:38,height:38,borderRadius:6,background:"rgba(200,255,0,.1)",
              border:`1px solid rgba(200,255,0,.2)`,display:"flex",alignItems:"center",
              justifyContent:"center",margin:"0 auto 14px",cursor:"pointer",fontSize:11,fontWeight:800,
              color:B.acid,fontFamily:"Syne,sans-serif",letterSpacing:"-0.02em"}}>nx</div>
          )}

          {NAV.map((item,i) => {
            const icons = ["grid","users","cal","mail","bar","brain","upload","gear"];
            const act = page===item.id||(item.id==="clts"&&page==="detail");
            return (
              <div key={item.id} className={`nav-item ${act?"active":""}`} onClick={()=>setPage(item.id)}
                style={{display:"flex",alignItems:"center",gap:10,padding:"9px 10px",
                  borderRadius:8,cursor:"pointer",marginBottom:2,whiteSpace:"nowrap",
                  color:act?B.acid:B.muted,borderLeft:"2px solid transparent",
                  transition:"all 0.13s",fontWeight:act?700:400,fontSize:12,
                  fontFamily:"Syne,sans-serif",letterSpacing:"-0.01em"}}>
                <IC n={icons[i]||"grid"} s={15} c={act?B.acid:B.muted}/>
                {!slim&&<span>{item.label}</span>}
                {!slim&&act&&(
                  <div style={{marginLeft:"auto",width:4,height:4,borderRadius:"50%",background:B.acid,
                    boxShadow:`0 0 6px ${B.acid}`}}/>
                )}
              </div>
            );
          })}

          {/* bottom: Uma solução neuraxIA */}
          {!slim && (
            <div style={{marginTop:"auto",padding:"14px 10px 4px",borderTop:`1px solid ${B.border}`}}>
              <div style={{fontSize:9,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.06em",lineHeight:1.6}}>
                Uma solução<br/>
                <span style={{color:B.acid,fontWeight:700,fontSize:10}}>neuraxIA</span>
              </div>
            </div>
          )}
        </nav>

        {/* ── MAIN ── */}
        <main style={{flex:1,padding:"26px 28px",overflowY:"auto",minWidth:0,background:B.black}}>
          {PAGES[page]||<DashPage/>}
        </main>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{background:B.dark,borderTop:`1px solid ${B.border}`,
        padding:"12px 24px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:14,letterSpacing:"-0.03em"}}>
          <span style={{color:B.white}}>neurax</span><span style={{color:B.acid}}>IA</span>
        </div>
        <span style={{fontSize:9,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.06em"}}>
          RETAIL INTELLIGENCE PLATFORM · PUKET SP CENTRO · V0.1 MVP
        </span>
        <span style={{fontSize:9,color:B.dim,fontFamily:"Space Mono,monospace",letterSpacing:"0.06em"}}>
          UMA SOLUÇÃO <span style={{color:B.acid}}>neuraxIA</span>
        </span>
      </footer>
    </div>
  );
}
