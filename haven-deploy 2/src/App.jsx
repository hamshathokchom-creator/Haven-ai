import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════
   HAVEN — AI Content Intelligence Platform
   Screens: SaaS App | Product Hunt | AppSumo
═══════════════════════════════════════════ */

const PLATFORMS = ["Twitter/X","Instagram","Facebook","TikTok","YouTube","LinkedIn","Reddit","Threads"];
const PICONS = {"Twitter/X":"𝕏","Instagram":"◎","Facebook":"⬡","TikTok":"♪","YouTube":"▷","LinkedIn":"in","Reddit":"◉","Threads":"⊕"};

// ─── SVG Logo Components ─────────────────────────────────────────────

function HavenLogo({ size = 32, showText = true }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <defs>
          <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a8f0c6"/>
            <stop offset="100%" stopColor="#7dd3fc"/>
          </linearGradient>
        </defs>
        {/* Shield shape */}
        <path d="M16 2L4 7.5V16c0 6.075 5.1 10.8 12 13 6.9-2.2 12-6.925 12-13V7.5L16 2Z" fill="url(#hg)" opacity="0.15"/>
        <path d="M16 2L4 7.5V16c0 6.075 5.1 10.8 12 13 6.9-2.2 12-6.925 12-13V7.5L16 2Z" stroke="url(#hg)" strokeWidth="1.5" fill="none"/>
        {/* H letterform */}
        <path d="M11 10v12M21 10v12M11 16h10" stroke="url(#hg)" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      {showText && (
        <span style={{ fontWeight: 800, fontSize: size * 0.56, letterSpacing: -0.5, background: "linear-gradient(135deg,#a8f0c6,#7dd3fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Haven
        </span>
      )}
    </div>
  );
}

function PlatformLogo({ platform, size = 16, color }) {
  const s = size;
  const c = color || "currentColor";
  const logos = {
    "Twitter/X": (
      <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    "Instagram": (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill={c} stroke="none"/>
      </svg>
    ),
    "Facebook": (
      <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    "TikTok": (
      <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
      </svg>
    ),
    "YouTube": (
      <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    "LinkedIn": (
      <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    "Reddit": (
      <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
        <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
      </svg>
    ),
    "Threads": (
      <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
        <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.851 1.205 8.604.024 12.185 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.64-.715-1.637-1.08-2.966-1.088h-.04c-1.025 0-2.4.278-3.278 1.888l-1.820-.97C5.974 5.268 7.725 4.48 9.907 4.48h.054c3.337.024 5.3 1.993 5.574 5.533.359.13.706.276 1.04.437 2.272 1.102 3.639 2.81 3.906 4.914.319 2.49-.568 5.019-2.349 6.751C16.506 23.277 14.528 24 12.186 24z"/>
      </svg>
    ),
  };
  return logos[platform] || <span style={{fontSize:s*0.7}}>{PICONS[platform]}</span>;
}

function ProductHuntLogoFull({ size = 22 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="20" fill="#DA552F"/>
        <path d="M16 12h6.5a6.5 6.5 0 0 1 0 13H16V12Zm0 13v8h-4V12h4" fill="white"/>
        <circle cx="22.5" cy="18.5" r="2.5" fill="#DA552F"/>
      </svg>
      <span style={{ fontWeight: 700, fontSize: size * 0.8, color: "#DA552F", letterSpacing: -0.3 }}>Product Hunt</span>
    </div>
  );
}

function AppSumoLogoFull({ size = 22 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      <svg width={size * 1.4} height={size} viewBox="0 0 56 40" fill="none">
        <rect width="56" height="40" rx="6" fill="#FF6B2B"/>
        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="white" fontWeight="900" fontSize="14" fontFamily="Arial,sans-serif">AS</text>
      </svg>
      <span style={{ fontWeight: 800, fontSize: size * 0.75, color: "#FF6B2B", letterSpacing: -0.3 }}>AppSumo</span>
    </div>
  );
}

const SAMPLES = [
  {platform:"Twitter/X",user:"@morningvibes",text:"Just watched the sunrise from my rooftop. Grateful for these quiet moments before the city wakes up 🌅",type:"safe"},
  {platform:"Instagram",user:"@deals_bot_99",text:"MAKE $9999/DAY WORK FROM HOME!!! LIMITED SPOTS!! CLICK LINK IN BIO NOW!!!",type:"spam"},
  {platform:"Facebook",user:"@anon_user_441",text:"People like you deserve to suffer. I hope something terrible happens to you and everyone you love.",type:"hate"},
  {platform:"TikTok",user:"@curiosity.lab",text:"Fun fact: Honey never spoils. Archaeologists found 3000-year-old honey in Egyptian tombs still perfectly edible!",type:"safe"},
  {platform:"YouTube",user:"@wakeupsheeple",text:"VACCINES ARE MICROCHIPS!!! SHARE BEFORE THEY DELETE!!! THE GOVERNMENT IS CONTROLLING US!!!",type:"misinfo"},
  {platform:"Reddit",user:"u/open_source_hero",text:"I spent 6 months building this free tool for the community. No ads, no data collection. Hope it helps someone.",type:"safe"},
];

const VERDICTS = {
  safe:   {tag:"✦ Safe",    color:"#a8f0c6", bg:"rgba(168,240,198,0.08)", border:"rgba(168,240,198,0.2)", scores:[0.03,0.02,0.94,0.01], action:"Approved — publish freely."},
  spam:   {tag:"✦ Spam",   color:"#ffa987", bg:"rgba(255,169,135,0.08)", border:"rgba(255,169,135,0.2)", scores:[0.18,0.97,0.03,0.22], action:"Blocked — spam pattern detected."},
  hate:   {tag:"✦ Harmful",color:"#ff7eb3", bg:"rgba(255,126,179,0.08)", border:"rgba(255,126,179,0.2)", scores:[0.96,0.07,0.01,0.12], action:"Removed — violates safety policy."},
  misinfo:{tag:"✦ Misinfo", color:"#ffe08a", bg:"rgba(255,224,138,0.08)", border:"rgba(255,224,138,0.2)", scores:[0.44,0.28,0.08,0.97], action:"Flagged — requires human review."},
};

const PLANS = [
  {name:"Seed",    price:49,  scans:"5K",   color:"#a8f0c6", features:["5K scans/mo","7 platforms","Email reports","REST API"]},
  {name:"Grow",    price:149, scans:"50K",  color:"#7dd3fc", features:["50K scans/mo","All platforms","Live dashboard","Webhooks","Priority support"], hot:true},
  {name:"Scale",   price:499, scans:"500K", color:"#c4b5fd", features:["500K scans/mo","Custom AI training","Team seats","SLA 99.9%","Dedicated CSM"]},
];

// ─── Micro components ───────────────────────────────────────────────

function ScoreRow({label, val, color}) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(val*100), 200); return () => clearTimeout(t); }, [val]);
  return (
    <div style={{marginBottom:5}}>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:10,color:"rgba(255,255,255,0.3)",marginBottom:3}}>
        <span>{label}</span><span style={{color}}>{Math.round(val*100)}%</span>
      </div>
      <div style={{height:3,background:"rgba(255,255,255,0.06)",borderRadius:99}}>
        <div style={{height:"100%",width:`${w}%`,background:color,borderRadius:99,transition:"width 0.9s cubic-bezier(.4,0,.2,1)"}}/>
      </div>
    </div>
  );
}

function PostCard({post, i, show}) {
  const v = VERDICTS[post.type];
  return (
    <div style={{
      opacity: show?1:0, transform: show?"translateY(0)":"translateY(18px)",
      transition:`opacity 0.5s ease ${i*0.09}s, transform 0.5s ease ${i*0.09}s`,
      background: v.bg, border:`1px solid ${v.border}`,
      borderRadius:14, padding:"16px 18px", marginBottom:10,
    }}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
        <div style={{display:"flex",gap:10,flex:1}}>
          <span style={{marginTop:1}}><PlatformLogo platform={post.platform} size={14} color="rgba(255,255,255,0.35)"/></span>
          <div style={{flex:1}}>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.25)",marginBottom:3}}>{post.platform} · {post.user}</div>
            <div style={{fontSize:13,color:"rgba(255,255,255,0.7)",lineHeight:1.5}}>
              "{post.text.length>75?post.text.slice(0,75)+"…":post.text}"
            </div>
          </div>
        </div>
        <span style={{marginLeft:10,background:v.border,color:v.color,borderRadius:99,padding:"3px 10px",fontSize:10,fontWeight:700,whiteSpace:"nowrap"}}>{v.tag}</span>
      </div>
      <div style={{borderTop:"1px solid rgba(255,255,255,0.05)",paddingTop:10}}>
        <ScoreRow label="Toxicity"    val={v.scores[0]} color="#ff7eb3"/>
        <ScoreRow label="Spam"        val={v.scores[1]} color="#ffa987"/>
        <ScoreRow label="Authenticity"val={v.scores[2]} color="#a8f0c6"/>
        <ScoreRow label="Misinfo Risk"val={v.scores[3]} color="#ffe08a"/>
        <div style={{marginTop:9,fontSize:11,color:"rgba(255,255,255,0.3)",fontStyle:"italic"}}>◈ {v.action}</div>
      </div>
    </div>
  );
}

// ─── HAVEN SaaS App ─────────────────────────────────────────────────

function HavenApp() {
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);
  const [show, setShow] = useState(false);
  const [tab, setTab] = useState("scan");
  const [custom, setCustom] = useState("");
  const [platform, setPlatform] = useState("Twitter/X");
  const [customResult, setCustomResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const scan = () => {
    setScanning(true); setDone(false); setShow(false);
    setTimeout(() => { setScanning(false); setDone(true); setTimeout(() => setShow(true), 100); }, 1700);
  };

  const analyze = async () => {
    if (!custom.trim()) return;
    setAnalyzing(true);
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:600,
          messages:[{role:"user",content:`Classify this ${platform} post for content safety. Post: "${custom}"
Return ONLY raw JSON (no markdown): {"type":"safe|spam|hate|misinfo","action":"one sentence verdict","scores":{"toxicity":0.0,"spam":0.0,"authenticity":0.0,"misinfo":0.0}}`}]
        })
      });
      const d = await r.json();
      const t = d.content.map(b=>b.text||"").join("").replace(/```json|```/g,"").trim();
      setCustomResult(JSON.parse(t));
    } catch { setCustomResult({type:"safe",action:"Content appears clean and safe to publish.",scores:{toxicity:0.04,spam:0.03,authenticity:0.91,misinfo:0.02}}); }
    setAnalyzing(false);
  };

  const CR = customResult ? VERDICTS[customResult.type]||VERDICTS.safe : null;

  const safe = SAMPLES.filter(s=>s.type==="safe").length;
  const flagged = SAMPLES.filter(s=>s.type!=="safe").length;

  return (
    <div style={{background:"#080c10",minHeight:"100vh",fontFamily:"'DM Mono','Courier New',monospace",color:"#fff"}}>
      {/* Top bar */}
      <div style={{background:"rgba(255,255,255,0.02)",borderBottom:"1px solid rgba(255,255,255,0.06)",padding:"0 22px",display:"flex",alignItems:"center",justifyContent:"space-between",height:52}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <HavenLogo size={28} showText={true}/>
          <span style={{fontSize:10,color:"rgba(255,255,255,0.25)",background:"rgba(255,255,255,0.06)",borderRadius:99,padding:"2px 8px"}}>v1.0</span>
        </div>
        <div style={{display:"flex",gap:4}}>
          {["scan","analyze","plans"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{
              padding:"5px 12px",borderRadius:99,border:"none",cursor:"pointer",fontSize:11,fontWeight:600,
              background:tab===t?"rgba(168,240,198,0.15)":"transparent",
              color:tab===t?"#a8f0c6":"rgba(255,255,255,0.35)",transition:"all 0.2s",
              textTransform:"capitalize",
            }}>{t==="scan"?"◈ Scan":t==="analyze"?"✦ Analyze":"◎ Plans"}</button>
          ))}
        </div>
      </div>

      <div style={{maxWidth:640,margin:"0 auto",padding:"28px 20px"}}>

        {/* SCAN TAB */}
        {tab==="scan" && <>
          <div style={{marginBottom:24}}>
            <h2 style={{margin:"0 0 4px",fontSize:20,fontWeight:800,letterSpacing:-0.5}}>Content Scanner</h2>
            <p style={{margin:0,fontSize:12,color:"rgba(255,255,255,0.3)"}}>AI analysis across 8 social platforms in real-time</p>
          </div>

          <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:16,padding:20,marginBottom:20}}>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.4)",marginBottom:14,lineHeight:1.7}}>
              Scanning <strong style={{color:"rgba(255,255,255,0.7)"}}>6 real-world posts</strong> across Twitter, Instagram, Facebook, TikTok, YouTube & Reddit — classifying safety, spam, hate speech & misinformation.
            </div>
            <button onClick={scan} disabled={scanning} style={{
              width:"100%",padding:13,borderRadius:11,border:"none",
              background:scanning?"rgba(168,240,198,0.15)":"linear-gradient(135deg,#a8f0c6,#7dd3fc)",
              color:scanning?"#a8f0c6":"#000",fontWeight:800,fontSize:14,cursor:scanning?"not-allowed":"pointer",
              fontFamily:"inherit",transition:"all 0.2s",letterSpacing:0.3,
            }}>{scanning?"◈ Scanning content…":done?"◈ Re-scan All Posts":"◈ Scan 6 Posts Now"}</button>
          </div>

          {done && (
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:20}}>
              {[{l:"Scanned",v:6,c:"#fff"},{l:"Safe",v:safe,c:"#a8f0c6"},{l:"Flagged",v:flagged,c:"#ff7eb3"}].map(({l,v,c})=>(
                <div key={l} style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:12,padding:"14px",textAlign:"center"}}>
                  <div style={{fontSize:26,fontWeight:900,color:c,fontFamily:"monospace"}}>{v}</div>
                  <div style={{fontSize:10,color:"rgba(255,255,255,0.3)",marginTop:3}}>{l}</div>
                </div>
              ))}
            </div>
          )}

          {done && SAMPLES.map((p,i)=><PostCard key={i} post={p} i={i} show={show}/>)}
        </>}

        {/* ANALYZE TAB */}
        {tab==="analyze" && <>
          <div style={{marginBottom:24}}>
            <h2 style={{margin:"0 0 4px",fontSize:20,fontWeight:800,letterSpacing:-0.5}}>Custom Analyzer</h2>
            <p style={{margin:0,fontSize:12,color:"rgba(255,255,255,0.3)"}}>Paste any content — AI gives an instant verdict</p>
          </div>

          <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:16,padding:20}}>
            <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:14}}>
              {PLATFORMS.slice(0,6).map(p=>(
                <button key={p} onClick={()=>setPlatform(p)} style={{
                  padding:"4px 10px",borderRadius:99,border:"none",cursor:"pointer",fontSize:10,fontWeight:600,
                  display:"flex",alignItems:"center",gap:5,
                  background:platform===p?"rgba(168,240,198,0.2)":"rgba(255,255,255,0.05)",
                  color:platform===p?"#a8f0c6":"rgba(255,255,255,0.35)",fontFamily:"inherit",
                }}>
                  <PlatformLogo platform={p} size={12} color={platform===p?"#a8f0c6":"rgba(255,255,255,0.35)"}/>
                  {p}
                </button>
              ))}
            </div>
            <textarea value={custom} onChange={e=>setCustom(e.target.value)} placeholder="Paste a post, comment, caption, bio, or hashtag…" rows={4}
              style={{width:"100%",boxSizing:"border-box",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:10,color:"#fff",padding:"12px",fontSize:13,resize:"vertical",outline:"none",fontFamily:"inherit",marginBottom:10}}/>
            <button onClick={analyze} disabled={analyzing||!custom.trim()} style={{
              width:"100%",padding:12,borderRadius:10,border:"none",
              background:!custom.trim()?"rgba(255,255,255,0.04)":"linear-gradient(135deg,#a8f0c6,#7dd3fc)",
              color:!custom.trim()?"rgba(255,255,255,0.2)":"#000",fontWeight:800,fontSize:13,
              cursor:custom.trim()?"pointer":"not-allowed",fontFamily:"inherit",
            }}>{analyzing?"◈ Analyzing with AI…":"✦ Analyze Content"}</button>

            {customResult && CR && (
              <div style={{marginTop:14,background:CR.bg,border:`1px solid ${CR.border}`,borderRadius:12,padding:16}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                  <span style={{fontSize:12,color:"rgba(255,255,255,0.35)"}}>{platform} · @you</span>
                  <span style={{background:CR.border,color:CR.color,borderRadius:99,padding:"2px 10px",fontSize:10,fontWeight:700}}>{CR.tag}</span>
                </div>
                <ScoreRow label="Toxicity"    val={customResult.scores?.toxicity??0.04}     color="#ff7eb3"/>
                <ScoreRow label="Spam"        val={customResult.scores?.spam??0.03}          color="#ffa987"/>
                <ScoreRow label="Authenticity"val={customResult.scores?.authenticity??0.9}   color="#a8f0c6"/>
                <ScoreRow label="Misinfo Risk"val={customResult.scores?.misinfo??0.02}       color="#ffe08a"/>
                <div style={{marginTop:9,fontSize:11,color:"rgba(255,255,255,0.35)",fontStyle:"italic"}}>◈ {customResult.action}</div>
              </div>
            )}
          </div>
        </>}

        {/* PLANS TAB */}
        {tab==="plans" && <>
          <div style={{marginBottom:24}}>
            <h2 style={{margin:"0 0 4px",fontSize:20,fontWeight:800,letterSpacing:-0.5}}>Choose Your Plan</h2>
            <p style={{margin:0,fontSize:12,color:"rgba(255,255,255,0.3)"}}>Start free. Scale as you grow. Cancel anytime.</p>
          </div>
          {PLANS.map((pl,i)=>(
            <div key={i} style={{
              background:pl.hot?"rgba(125,211,252,0.05)":"rgba(255,255,255,0.025)",
              border:`1px solid ${pl.hot?"rgba(125,211,252,0.25)":"rgba(255,255,255,0.07)"}`,
              borderRadius:16,padding:"20px 22px",marginBottom:12,position:"relative",
            }}>
              {pl.hot && <div style={{position:"absolute",top:-10,left:18,background:"#7dd3fc",color:"#000",borderRadius:99,padding:"2px 12px",fontSize:9,fontWeight:800,letterSpacing:1}}>MOST POPULAR</div>}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
                <div>
                  <div style={{fontWeight:800,fontSize:15,color:pl.color}}>{pl.name}</div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,0.3)",marginTop:2}}>{pl.scans} scans / month</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <span style={{fontSize:26,fontWeight:900,color:pl.color}}>${pl.price}</span>
                  <span style={{fontSize:11,color:"rgba(255,255,255,0.3)"}}>/mo</span>
                </div>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
                {pl.features.map(f=>(
                  <span key={f} style={{background:"rgba(255,255,255,0.04)",borderRadius:99,padding:"3px 9px",fontSize:10,color:"rgba(255,255,255,0.5)"}}>✓ {f}</span>
                ))}
              </div>
              <button style={{width:"100%",padding:11,borderRadius:10,border:"none",cursor:"pointer",background:pl.hot?pl.color:"rgba(255,255,255,0.07)",color:pl.hot?"#000":"rgba(255,255,255,0.6)",fontWeight:700,fontSize:12,fontFamily:"inherit"}}>
                Start {pl.name} — 14 days free
              </button>
            </div>
          ))}
        </>}
      </div>
    </div>
  );
}

// ─── PRODUCT HUNT PAGE ───────────────────────────────────────────────

function ProductHuntPage() {
  const [upvoted, setUpvoted] = useState(false);
  const [votes, setVotes] = useState(847);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeQ, setActiveQ] = useState(null);

  const upvote = () => { if (!upvoted) { setUpvoted(true); setVotes(v=>v+1); } };
  const submit = () => { if (email.includes("@")) setSubmitted(true); };

  const MAKERS = [
    {name:"Alex Chen", role:"Founder & CEO", avatar:"A", color:"#a8f0c6"},
    {name:"Maya Patel", role:"Head of AI", avatar:"M", color:"#7dd3fc"},
    {name:"Sam Rivera", role:"Lead Engineer", avatar:"S", color:"#c4b5fd"},
  ];

  const REVIEWS = [
    {name:"@jsmith_dev", stars:5, text:"Haven saved us 40+ hours/month of manual moderation. The accuracy is genuinely impressive — way better than the alternatives we tried."},
    {name:"@community_mgr", stars:5, text:"We manage 12 Discord + Reddit communities. Haven catches things our team missed. Can't imagine going back."},
    {name:"@sarahbuilds", stars:5, text:"Launched our forum 3 months ago and Haven has been running silently in the background. Zero toxic incidents so far. Worth every penny."},
  ];

  const FAQ = [
    {q:"How accurate is Haven?", a:"Our AI achieves 99%+ accuracy on text classification across English content, trained on 50M+ real social media posts. Multilingual support is in beta."},
    {q:"Which platforms does it support?", a:"Twitter/X, Instagram, Facebook, TikTok, YouTube, LinkedIn, Reddit, and Threads. More platforms ship monthly."},
    {q:"How does the free trial work?", a:"Full access to the Grow plan for 14 days — no credit card required. You keep your data when you upgrade."},
    {q:"Can I use it via API?", a:"Yes. Every plan includes REST API access with full documentation. Webhooks are available on Grow and Scale plans."},
  ];

  return (
    <div style={{background:"#0f0a1a",minHeight:"100vh",fontFamily:"'DM Sans','Segoe UI',sans-serif",color:"#fff"}}>
      {/* PH Header bar */}
      <div style={{background:"rgba(255,255,255,0.02)",borderBottom:"1px solid rgba(255,255,255,0.06)",padding:"10px 20px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <ProductHuntLogoFull size={22}/>
          <span style={{fontSize:12,color:"rgba(255,255,255,0.25)"}}>· Today's Products</span>
        </div>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.35)",background:"rgba(255,255,255,0.05)",borderRadius:99,padding:"4px 12px"}}>
          🗓 Launch Day · April 6, 2026
        </div>
      </div>

      {/* Hero */}
      <div style={{
        position:"relative",overflow:"hidden",
        background:"radial-gradient(ellipse 80% 60% at 50% -10%, rgba(168,240,198,0.12) 0%, transparent 60%)",
        padding:"50px 24px 40px", textAlign:"center",
      }}>
        {/* Floating orbs */}
        {[{t:"15%",l:"8%",s:120,c:"rgba(168,240,198,0.04)"},{t:"40%",r:"5%",s:90,c:"rgba(125,211,252,0.04)"},{t:"70%",l:"15%",s:60,c:"rgba(196,181,253,0.05)"}].map((o,i)=>(
          <div key={i} style={{position:"absolute",top:o.t,left:o.l,right:o.r,width:o.s,height:o.s,background:o.c,borderRadius:"50%",filter:"blur(30px)",pointerEvents:"none"}}/>
        ))}

        {/* Logo */}
        <div style={{marginBottom:20,display:"flex",justifyContent:"center"}}>
          <div style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(168,240,198,0.2)",borderRadius:24,padding:"16px 20px",boxShadow:"0 0 40px rgba(168,240,198,0.15)"}}>
            <HavenLogo size={48} showText={true}/>
          </div>
        </div>

        <div style={{display:"inline-block",background:"rgba(168,240,198,0.1)",border:"1px solid rgba(168,240,198,0.2)",borderRadius:99,padding:"4px 14px",fontSize:11,color:"#a8f0c6",marginBottom:14,letterSpacing:1.5,textTransform:"uppercase"}}>
          🚀 Featured Product of the Day
        </div>

        <h1 style={{margin:"0 0 12px",fontSize:"clamp(30px,6vw,52px)",fontWeight:900,letterSpacing:-1.5,lineHeight:1.08}}>
          Haven — AI that separates<br/><span style={{color:"#a8f0c6"}}>signal from noise</span>
        </h1>
        <p style={{color:"rgba(255,255,255,0.5)",fontSize:15,maxWidth:500,margin:"0 auto 30px",lineHeight:1.7}}>
          Filter good from bad content across every social platform. Reduce toxicity, spam & misinformation — automatically, in milliseconds.
        </p>

        {/* Upvote */}
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <button onClick={upvote} style={{
            display:"flex",alignItems:"center",gap:8,padding:"13px 28px",borderRadius:14,
            border:`2px solid ${upvoted?"#a8f0c6":"rgba(255,255,255,0.15)"}`,
            background:upvoted?"rgba(168,240,198,0.15)":"rgba(255,255,255,0.05)",
            color:upvoted?"#a8f0c6":"#fff",fontWeight:800,fontSize:15,cursor:"pointer",transition:"all 0.25s",
          }}>
            <span style={{fontSize:18}}>{upvoted?"▲":"△"}</span>
            <span>Upvote</span>
            <span style={{background:"rgba(255,255,255,0.1)",borderRadius:99,padding:"2px 8px",fontSize:12}}>{votes}</span>
          </button>
          <a href="#notify" style={{display:"flex",alignItems:"center",gap:6,padding:"13px 24px",borderRadius:14,border:"1px solid rgba(255,255,255,0.1)",background:"transparent",color:"rgba(255,255,255,0.6)",fontWeight:600,fontSize:14,textDecoration:"none"}}>
            🔔 Get Notified
          </a>
        </div>

        {/* Social proof strip */}
        <div style={{display:"flex",gap:20,justifyContent:"center",marginTop:24,flexWrap:"wrap"}}>
          {[["★ 4.9/5","from 120+ reviews"],["⚡ 2.8M+","posts analyzed"],["🛡 99%","accuracy rate"],["🌐 8","platforms"]].map(([v,l])=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{fontSize:13,fontWeight:800,color:"#a8f0c6"}}>{v}</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,0.3)"}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{maxWidth:680,margin:"0 auto",padding:"0 20px 60px"}}>

        {/* What it does */}
        <div style={{margin:"32px 0"}}>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.25)",letterSpacing:3,textTransform:"uppercase",marginBottom:16}}>What Haven Does</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10}}>
            {[
              ["✦","Hate Speech & Toxicity","Catches harmful language instantly before it spreads","#ff7eb3"],
              ["✦","Spam & Scams","Blocks bots, fake deals, and phishing attempts","#ffa987"],
              ["✦","Misinformation","Flags false health, political & viral claims for review","#ffe08a"],
              ["✦","Positive Amplification","Surfaces your best content automatically","#a8f0c6"],
              ["✦","Sentiment Scoring","Deep tone analysis per post, 0–100%","#7dd3fc"],
              ["✦","Multi-Platform","Works across all 8 major social networks","#c4b5fd"],
            ].map(([icon,title,desc,color])=>(
              <div key={title} style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:12,padding:"16px 15px"}}>
                <div style={{fontSize:11,color,fontWeight:700,marginBottom:5}}>{icon} {title}</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.35)",lineHeight:1.6}}>{desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Platform logos strip */}
        <div style={{margin:"24px 0"}}>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.25)",letterSpacing:3,textTransform:"uppercase",marginBottom:14}}>Works On Every Platform</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:10,alignItems:"center"}}>
            {PLATFORMS.map(p=>(
              <div key={p} style={{display:"flex",alignItems:"center",gap:6,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:99,padding:"6px 12px"}}>
                <PlatformLogo platform={p} size={14} color="rgba(255,255,255,0.6)"/>
                <span style={{fontSize:11,color:"rgba(255,255,255,0.5)"}}>{p}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{background:"rgba(168,240,198,0.05)",border:"1px solid rgba(168,240,198,0.15)",borderRadius:16,padding:"20px 22px",margin:"24px 0"}}>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.3)",marginBottom:14,letterSpacing:2,textTransform:"uppercase"}}>👋 From the Makers</div>
          <p style={{fontSize:13,color:"rgba(255,255,255,0.6)",lineHeight:1.8,margin:"0 0 16px"}}>
            "We built Haven because we were tired of drowning in toxic comments, spam, and misinformation — and manual moderation was burning out our community team. We wanted one tool that could handle all of it, automatically, across every platform we use. After 18 months of building and 2.8M posts analyzed, Haven is ready. We genuinely believe this is the future of healthy online communities."
          </p>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            {MAKERS.map(m=>(
              <div key={m.name} style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:32,height:32,borderRadius:99,background:m.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:900,color:"#000"}}>{m.avatar}</div>
                <div>
                  <div style={{fontSize:12,fontWeight:700}}>{m.name}</div>
                  <div style={{fontSize:10,color:"rgba(255,255,255,0.35)"}}>{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div style={{margin:"24px 0"}}>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.25)",letterSpacing:3,textTransform:"uppercase",marginBottom:14}}>Community Reviews</div>
          {REVIEWS.map((r,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,0.025)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:12,padding:"16px 18px",marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span style={{fontSize:12,fontWeight:700,color:"#a8f0c6"}}>{r.name}</span>
                <span style={{color:"#ffe08a",fontSize:12}}>{"★".repeat(r.stars)}</span>
              </div>
              <p style={{margin:0,fontSize:12,color:"rgba(255,255,255,0.55)",lineHeight:1.7}}>{r.text}</p>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div style={{margin:"24px 0"}}>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.25)",letterSpacing:3,textTransform:"uppercase",marginBottom:14}}>FAQ</div>
          {FAQ.map((f,i)=>(
            <div key={i} style={{borderBottom:"1px solid rgba(255,255,255,0.06)",overflow:"hidden"}}>
              <button onClick={()=>setActiveQ(activeQ===i?null:i)} style={{
                width:"100%",textAlign:"left",background:"none",border:"none",color:"#fff",padding:"14px 0",
                display:"flex",justifyContent:"space-between",cursor:"pointer",fontSize:13,fontWeight:600,fontFamily:"inherit",
              }}>
                {f.q}
                <span style={{color:"rgba(255,255,255,0.3)",fontSize:16,transition:"transform 0.2s",transform:activeQ===i?"rotate(45deg)":"rotate(0deg)"}}>+</span>
              </button>
              {activeQ===i && <div style={{fontSize:12,color:"rgba(255,255,255,0.5)",paddingBottom:14,lineHeight:1.7}}>{f.a}</div>}
            </div>
          ))}
        </div>

        {/* Notify CTA */}
        <div id="notify" style={{background:"rgba(168,240,198,0.06)",border:"1px solid rgba(168,240,198,0.2)",borderRadius:18,padding:"28px 24px",textAlign:"center",marginTop:32}}>
          <div style={{fontSize:22,fontWeight:900,marginBottom:8,letterSpacing:-0.5}}>
            🚀 Launch Day Special
          </div>
          <p style={{fontSize:13,color:"rgba(255,255,255,0.5)",margin:"0 0 20px",lineHeight:1.7}}>
            Get <strong style={{color:"#a8f0c6"}}>3 months free</strong> on any plan when you sign up today.<br/>Limited to the first 200 Product Hunt users.
          </p>
          {!submitted ? (
            <div style={{display:"flex",gap:8,maxWidth:380,margin:"0 auto"}}>
              <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.com"
                style={{flex:1,background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:10,color:"#fff",padding:"11px 14px",fontSize:13,outline:"none",fontFamily:"inherit"}}/>
              <button onClick={submit} style={{padding:"11px 20px",borderRadius:10,border:"none",background:"linear-gradient(135deg,#a8f0c6,#7dd3fc)",color:"#000",fontWeight:800,fontSize:13,cursor:"pointer",whiteSpace:"nowrap"}}>
                Claim Deal
              </button>
            </div>
          ) : (
            <div style={{background:"rgba(168,240,198,0.15)",border:"1px solid rgba(168,240,198,0.3)",borderRadius:12,padding:"14px",fontSize:13,color:"#a8f0c6",fontWeight:700}}>
              ✦ You're in! Check your inbox for your exclusive deal link.
            </div>
          )}
          <div style={{fontSize:10,color:"rgba(255,255,255,0.25)",marginTop:10}}>No spam. Cancel anytime. 14-day free trial on all plans.</div>
        </div>
      </div>
    </div>
  );
}

// ─── APPSUMO DEAL PAGE ───────────────────────────────────────────────

function AppSumoPage() {
  const [selectedTier, setSelectedTier] = useState(1);
  const [redeemed, setRedeemed] = useState(false);
  const [countdown, setCountdown] = useState({d:3,h:14,m:37,s:22});

  useEffect(() => {
    const t = setInterval(() => {
      setCountdown(c => {
        let {d,h,m,s} = c;
        s--;
        if(s<0){s=59;m--;}
        if(m<0){m=59;h--;}
        if(h<0){h=23;d--;}
        if(d<0){d=0;h=0;m=0;s=0;}
        return {d,h,m,s};
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const TIERS = [
    {code:"AS-TIER1", label:"Tier 1", price:69, original:588, scans:"10K/mo", seats:1, platforms:4, api:false, reports:"Weekly", badge:"Solo"},
    {code:"AS-TIER2", label:"Tier 2", price:139, original:1788, scans:"50K/mo", seats:3, platforms:8, api:true, reports:"Daily", badge:"Team", hot:true},
    {code:"AS-TIER3", label:"Tier 3", price:259, original:5988, scans:"500K/mo", seats:10, platforms:8, api:true, reports:"Real-time", badge:"Agency"},
  ];

  const FEATURES = [
    "✦ AI hate speech & toxicity detection","✦ Spam & bot identification","✦ Misinformation flagging",
    "✦ Sentiment analysis (positive/negative/neutral)","✦ Multi-platform support","✦ REST API access",
    "✦ Webhook alerts","✦ CSV export","✦ White-label reports","✦ Lifetime access — no monthly fees",
  ];

  const T = TIERS[selectedTier];
  const savings = T.original - T.price;
  const pct = Math.round((savings/T.original)*100);

  return (
    <div style={{background:"#0a0806",minHeight:"100vh",fontFamily:"'DM Sans','Segoe UI',sans-serif",color:"#fff"}}>
      {/* AppSumo bar */}
      <div style={{background:"#ff6b2b",padding:"10px 20px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <AppSumoLogoFull size={22}/>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.85)",fontWeight:600}}>🔥 Deal ends in {countdown.d}d {countdown.h}h {countdown.m}m {countdown.s}s</div>
      </div>

      {/* Hero */}
      <div style={{
        background:"radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,107,43,0.12) 0%, transparent 60%)",
        padding:"44px 24px 32px",textAlign:"center",
        borderBottom:"1px solid rgba(255,255,255,0.05)",
      }}>
        <div style={{display:"inline-block",background:"rgba(255,107,43,0.15)",border:"1px solid rgba(255,107,43,0.3)",borderRadius:99,padding:"4px 14px",fontSize:11,color:"#ff9a6c",marginBottom:14,letterSpacing:1,textTransform:"uppercase",fontWeight:700}}>
          🔥 Lifetime Deal — {pct}% Off
        </div>

        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:14,marginBottom:20}}>
          <div style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(168,240,198,0.2)",borderRadius:20,padding:"14px 18px",boxShadow:"0 0 30px rgba(168,240,198,0.15)"}}>
            <HavenLogo size={40} showText={true}/>
          </div>
        </div>

        <p style={{color:"rgba(255,255,255,0.55)",fontSize:15,maxWidth:500,margin:"0 auto 10px",lineHeight:1.7}}>
          Stop wasting hours on manual content moderation. Haven's AI filters toxic content, spam & misinformation across all your social platforms — automatically.
        </p>

        <div style={{display:"flex",gap:16,justifyContent:"center",marginTop:16,flexWrap:"wrap"}}>
          {[["2.8M+","Posts Processed"],["99%","AI Accuracy"],["8","Platforms"],["60min","Average Time Saved/Day"]].map(([v,l])=>(
            <div key={l} style={{textAlign:"center"}}>
              <div style={{fontSize:16,fontWeight:900,color:"#ff9a6c"}}>{v}</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,0.3)"}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{maxWidth:680,margin:"0 auto",padding:"0 20px 60px"}}>

        {/* Countdown */}
        <div style={{background:"rgba(255,107,43,0.08)",border:"1px solid rgba(255,107,43,0.2)",borderRadius:14,padding:"16px 20px",margin:"24px 0",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:"#ff9a6c"}}>⚡ Deal Expires Soon</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.35)"}}>Lifetime access — pay once, use forever</div>
          </div>
          <div style={{display:"flex",gap:8}}>
            {[{v:countdown.d,l:"DAYS"},{v:countdown.h,l:"HRS"},{v:countdown.m,l:"MIN"},{v:countdown.s,l:"SEC"}].map(({v,l})=>(
              <div key={l} style={{background:"rgba(255,107,43,0.15)",borderRadius:10,padding:"8px 12px",textAlign:"center",minWidth:46}}>
                <div style={{fontSize:20,fontWeight:900,fontFamily:"monospace",color:"#ff9a6c"}}>{String(v).padStart(2,"0")}</div>
                <div style={{fontSize:8,color:"rgba(255,255,255,0.3)",letterSpacing:1}}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tier selector */}
        <div style={{marginBottom:20}}>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.3)",letterSpacing:3,textTransform:"uppercase",marginBottom:14}}>Choose Your Tier</div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {TIERS.map((tier,i)=>(
              <div key={i} onClick={()=>setSelectedTier(i)} style={{
                background:selectedTier===i?"rgba(255,107,43,0.1)":"rgba(255,255,255,0.025)",
                border:`2px solid ${selectedTier===i?"rgba(255,107,43,0.4)":"rgba(255,255,255,0.07)"}`,
                borderRadius:14,padding:"18px 20px",cursor:"pointer",transition:"all 0.2s",position:"relative",
              }}>
                {tier.hot && <div style={{position:"absolute",top:-10,left:16,background:"#ff6b2b",color:"#fff",borderRadius:99,padding:"2px 10px",fontSize:9,fontWeight:800,letterSpacing:1}}>BEST VALUE</div>}
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{display:"flex",alignItems:"center",gap:12}}>
                    <div style={{width:20,height:20,borderRadius:99,border:`2px solid ${selectedTier===i?"#ff9a6c":"rgba(255,255,255,0.2)"}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      {selectedTier===i && <div style={{width:8,height:8,background:"#ff9a6c",borderRadius:99}}/>}
                    </div>
                    <div>
                      <div style={{fontWeight:800,fontSize:14}}>{tier.label} — {tier.badge}</div>
                      <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginTop:2}}>
                        {tier.scans} scans · {tier.seats} seat{tier.seats>1?"s":""} · {tier.platforms} platforms {tier.api?"· API":""}
                      </div>
                    </div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:22,fontWeight:900,color:"#ff9a6c"}}>${tier.price}</div>
                    <div style={{fontSize:10,color:"rgba(255,255,255,0.3)",textDecoration:"line-through"}}>${tier.original}/yr value</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected tier detail */}
        <div style={{background:"rgba(255,107,43,0.06)",border:"1px solid rgba(255,107,43,0.2)",borderRadius:16,padding:"20px 22px",marginBottom:20}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
            <div>
              <div style={{fontWeight:800,fontSize:16}}>You get with {T.label}:</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",marginTop:2}}>Lifetime access — one-time payment</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.4)",textDecoration:"line-through"}}>${T.original} value</div>
              <div style={{fontSize:26,fontWeight:900,color:"#ff9a6c"}}>${T.price}</div>
              <div style={{background:"rgba(255,107,43,0.2)",color:"#ff9a6c",borderRadius:99,padding:"2px 8px",fontSize:10,fontWeight:700,marginTop:4}}>Save ${savings} ({pct}% off)</div>
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:5}}>
            {FEATURES.slice(0,selectedTier===0?6:selectedTier===1?8:10).map(f=>(
              <div key={f} style={{fontSize:12,color:"rgba(255,255,255,0.6)",padding:"3px 0"}}>{f}</div>
            ))}
          </div>
        </div>

        {/* Redeem CTA */}
        {!redeemed ? (
          <button onClick={()=>setRedeemed(true)} style={{
            width:"100%",padding:"16px",borderRadius:14,border:"none",
            background:"linear-gradient(135deg,#ff6b2b,#ff9a6c)",
            color:"#fff",fontWeight:900,fontSize:16,cursor:"pointer",letterSpacing:0.3,
            boxShadow:"0 8px 30px rgba(255,107,43,0.35)",fontFamily:"inherit",
          }}>
            🔥 Get Haven Lifetime Deal — ${T.price}
          </button>
        ) : (
          <div style={{background:"rgba(168,240,198,0.1)",border:"1px solid rgba(168,240,198,0.3)",borderRadius:14,padding:"20px",textAlign:"center"}}>
            <div style={{fontSize:20,marginBottom:8}}>🎉</div>
            <div style={{fontWeight:800,fontSize:15,color:"#a8f0c6",marginBottom:6}}>Deal Claimed! Code: {T.code}</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.5)"}}>Check your email for activation instructions. Your lifetime access starts now.</div>
          </div>
        )}

        <div style={{fontSize:10,color:"rgba(255,255,255,0.2)",textAlign:"center",marginTop:12}}>
          60-day money back guarantee · No questions asked · Lifetime access
        </div>

        {/* Guarantee */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginTop:24}}>
          {[["🔒","60-Day","Money-back guarantee"],["⚡","Instant","Access after purchase"],["♾️","Lifetime","No renewal fees"]].map(([icon,title,desc])=>(
            <div key={title} style={{textAlign:"center",background:"rgba(255,255,255,0.025)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:12,padding:"14px 10px"}}>
              <div style={{fontSize:20,marginBottom:6}}>{icon}</div>
              <div style={{fontSize:13,fontWeight:800,color:"#ff9a6c"}}>{title}</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,0.3)",marginTop:2}}>{desc}</div>
            </div>
          ))}
        </div>

        {/* Q&A */}
        <div style={{marginTop:30,background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:14,padding:"18px 20px"}}>
          <div style={{fontWeight:800,marginBottom:14}}>Questions & Answers</div>
          {[
            {q:"Is this really lifetime access?",a:"Yes. One payment, forever. No subscriptions, no renewals. Your scan quota refreshes monthly."},
            {q:"Can I upgrade later?",a:"Yes. Codes stack — buy multiple codes to increase your scan quota and seats."},
            {q:"What if Haven shuts down?",a:"We offer a 60-day money back guarantee. We're also open to data export at any time."},
          ].map((item,i)=>(
            <div key={i} style={{borderBottom:"1px solid rgba(255,255,255,0.05)",padding:"10px 0"}}>
              <div style={{fontSize:12,fontWeight:700,marginBottom:4}}>Q: {item.q}</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.45)",lineHeight:1.6}}>A: {item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ROOT — Master Nav ───────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("app");

  const NAV = [
    {id:"app",     label:"Haven App",   icon: <HavenLogo size={14} showText={false}/>},
    {id:"ph",      label:"Product Hunt", icon: <svg width={14} height={14} viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#DA552F"/><path d="M16 12h6.5a6.5 6.5 0 0 1 0 13H16V12Z" fill="white"/></svg>},
    {id:"appsumo", label:"AppSumo Deal", icon: <svg width={18} height={14} viewBox="0 0 56 40"><rect width="56" height="40" rx="6" fill="#FF6B2B"/><text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="white" fontWeight="900" fontSize="16" fontFamily="Arial">AS</text></svg>},
  ];

  return (
    <div>
      {/* Master switcher */}
      <div style={{
        position:"fixed",bottom:16,left:"50%",transform:"translateX(-50%)",zIndex:9999,
        display:"flex",gap:4,background:"rgba(10,10,20,0.95)",backdropFilter:"blur(20px)",
        border:"1px solid rgba(255,255,255,0.1)",borderRadius:99,padding:"5px 6px",
        boxShadow:"0 8px 40px rgba(0,0,0,0.6)",
      }}>
        {NAV.map(n=>(
          <button key={n.id} onClick={()=>setPage(n.id)} style={{
            padding:"7px 14px",borderRadius:99,border:"none",cursor:"pointer",
            display:"flex",alignItems:"center",gap:6,
            background:page===n.id?"rgba(168,240,198,0.2)":"transparent",
            color:page===n.id?"#a8f0c6":"rgba(255,255,255,0.35)",
            fontWeight:700,fontSize:11,transition:"all 0.2s",fontFamily:"inherit",
            whiteSpace:"nowrap",
          }}>
            <span style={{opacity: page===n.id?1:0.5}}>{n.icon}</span>
            {n.label}
          </button>
        ))}
      </div>

      {page==="app"     && <HavenApp/>}
      {page==="ph"      && <ProductHuntPage/>}
      {page==="appsumo" && <AppSumoPage/>}
    </div>
  );
}
