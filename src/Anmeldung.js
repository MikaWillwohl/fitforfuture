import { useState, useCallback } from "react";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.REACT_APP_SUPABASE_URL, process.env.REACT_APP_SUPABASE_KEY);

// Cluster statt einzelner Firmen. Zuteilung zu den Firmen erfolgt erst nach Anmeldeschluss.
// "Eigener Wunsch" = freie Eingabe (z.B. Supermarkt), zählt als einer der 3 Wünsche.
const EIGEN = "Eigener Wunsch";
const CLUSTER = [
  { name: "Bank & Finanzen", icon: "🏦", text: "Beratung, Zahlen, Arbeit mit Kunden" },
  { name: "Bau & Dach", icon: "🏗️", text: "Draußen anpacken, Handwerk am Bau" },
  { name: "Elektro & Technik", icon: "⚡", text: "Strom, Anlagen, Technik verstehen" },
  { name: "Produktion & Industrie", icon: "🏭", text: "Maschinen, Fertigung, Abläufe" },
  { name: "Gastronomie & Lebensmittel", icon: "🥨", text: "Backen, Brauen, Gäste bewirten" },
  { name: EIGEN, icon: "✍️", text: "Etwas anderes? Trag selbst ein, was dich interessiert" },
];
const ANZAHL = 3;
const SCHULARTEN = ["Hauptschule","Realschule","Gymnasium"];
const G="#1a3a2a",LIME="#c8f060",CREAM="#f5f0e8",MUTED="#6b6b5a";

export default function Anmeldung({ onSuccess }) {
  const [vorname, setVorname] = useState("");
  const [nachname, setNachname] = useState("");
  const [klasse, setKlasse] = useState("");
  const [schulart, setSchulart] = useState("");
  const [lehrer, setLehrer] = useState("");
  const [handy, setHandy] = useState("");
  const [selected, setSelected] = useState([]); // Reihenfolge = Priorität
  const [eigenText, setEigenText] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const toggle = useCallback((c) => setSelected(p => p.includes(c) ? p.filter(x=>x!==c) : p.length<ANZAHL ? [...p,c] : p), []);
  const eigenAktiv = selected.includes(EIGEN);

  const submit = async () => {
    const e = {};
    if (!vorname.trim()) e.vorname="Pflichtfeld";
    if (!nachname.trim()) e.nachname="Pflichtfeld";
    if (!klasse.trim()) e.klasse="Pflichtfeld";
    if (!schulart) e.schulart="Bitte wählen";
    if (!handy.trim()) e.handy="Pflichtfeld";
    if (selected.length !== ANZAHL) e.companies=`Bitte genau ${ANZAHL} Bereiche wählen`;
    if (eigenAktiv && !eigenText.trim()) e.eigen="Bitte eintragen, was dich interessiert";
    setErrors(e);
    if (Object.keys(e).length) return;
    setSubmitting(true);
    const wuensche = selected.map((c,i)=> c===EIGEN ? `${i+1}. Eigener Wunsch: ${eigenText.trim()}` : `${i+1}. ${c}`);
    const {error} = await supabase.from("anmeldungen").insert([{
      vorname, nachname, klasse, schulart, lehrer, handy,
      companies: wuensche.join(", "),
      status: "neu"
    }]);
    setSubmitting(false);
    if (!error) onSuccess({vorname,nachname,klasse,schulart,companies:wuensche});
    else alert("Fehler. Bitte nochmal versuchen.");
  };

  const s = {
    field:{marginBottom:"1rem"},
    label:{display:"block",fontSize:".8rem",fontWeight:600,color:G,marginBottom:".4rem"},
    input:{width:"100%",padding:".65rem .9rem",border:`1.5px solid rgba(26,58,42,.15)`,borderRadius:".65rem",fontFamily:"'Inter',sans-serif",fontSize:".9rem",color:G,background:"#fff",outline:"none"},
    err:{fontSize:".75rem",color:"#c0392b",marginTop:".25rem"},
    card:{background:"#fff",borderRadius:"1.2rem",padding:"2rem",marginBottom:"1.2rem",border:"1px solid rgba(26,58,42,.08)"}
  };

  return (
    <div style={{background:CREAM,minHeight:"100vh",paddingTop:"4.5rem"}}>
      <div style={{maxWidth:680,margin:"0 auto",padding:"3rem 2rem 6rem"}}>
        <h1 style={{fontFamily:"'Inter',sans-serif",fontSize:"2.4rem",color:G,marginBottom:".6rem"}}>Workshop-<em style={{fontStyle:"italic",color:"#7ab828"}}>Anmeldung</em></h1>
        <p style={{fontSize:".95rem",color:MUTED,lineHeight:1.65,marginBottom:"2.5rem"}}>
          Du nimmst an <strong>drei Workshops</strong> teil. Wähle dafür <strong>3 Bereiche</strong>, die dich interessieren, in deiner Wunsch-Reihenfolge. Welche Unternehmen du besuchst, teilen wir nach dem Anmeldeschluss zu.
        </p>

        <div style={s.card}>
          <div style={{fontWeight:700,marginBottom:"1.4rem"}}>1. Persönliche Angaben</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
            <div style={s.field}><label style={s.label}>Vorname *</label><input style={{...s.input,borderColor:errors.vorname?"#c0392b":"rgba(26,58,42,.15)"}} value={vorname} onChange={e=>setVorname(e.target.value)} placeholder="Max" />{errors.vorname&&<div style={s.err}>{errors.vorname}</div>}</div>
            <div style={s.field}><label style={s.label}>Nachname *</label><input style={{...s.input,borderColor:errors.nachname?"#c0392b":"rgba(26,58,42,.15)"}} value={nachname} onChange={e=>setNachname(e.target.value)} placeholder="Mustermann" />{errors.nachname&&<div style={s.err}>{errors.nachname}</div>}</div>
            <div style={s.field}><label style={s.label}>Schulart *</label><select style={{...s.input,borderColor:errors.schulart?"#c0392b":"rgba(26,58,42,.15)"}} value={schulart} onChange={e=>setSchulart(e.target.value)}><option value="">Bitte wählen…</option>{SCHULARTEN.map(x=><option key={x}>{x}</option>)}</select>{errors.schulart&&<div style={s.err}>{errors.schulart}</div>}</div>
            <div style={s.field}><label style={s.label}>Klasse *</label><input style={{...s.input,borderColor:errors.klasse?"#c0392b":"rgba(26,58,42,.15)"}} value={klasse} onChange={e=>setKlasse(e.target.value)} placeholder="z.B. 9b" />{errors.klasse&&<div style={s.err}>{errors.klasse}</div>}</div>
            <div style={s.field}><label style={s.label}>Lehrkraft (optional)</label><input style={s.input} value={lehrer} onChange={e=>setLehrer(e.target.value)} placeholder="Frau Müller" /></div>
            <div style={s.field}><label style={s.label}>Handynummer *</label><input style={{...s.input,borderColor:errors.handy?"#c0392b":"rgba(26,58,42,.15)"}} value={handy} onChange={e=>setHandy(e.target.value)} placeholder="+49 176 …" />{errors.handy&&<div style={s.err}>{errors.handy}</div>}</div>
          </div>
        </div>

        <div style={s.card}>
          <div style={{fontWeight:700,marginBottom:".4rem"}}>2. Bereiche wählen</div>
          <div style={{fontSize:".8rem",color:MUTED,marginBottom:".9rem",lineHeight:1.5}}>Wähle genau 3 Bereiche. Dein erster Klick ist dein 1. Wunsch – falls ein Bereich voll ist, hilft uns die Reihenfolge bei der Einteilung.</div>
          <div style={{fontSize:".78rem",color:MUTED,marginBottom:".7rem"}}>Ausgewählt: <strong>{selected.length}</strong> / {ANZAHL} {errors.companies&&<span style={{color:"#c0392b",marginLeft:".4rem"}}>{errors.companies}</span>}</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr",gap:".6rem"}}>
            {CLUSTER.map(({name,icon,text})=>{
              const pos = selected.indexOf(name);
              const aktiv = pos !== -1;
              const gesperrt = selected.length===ANZAHL && !aktiv;
              return (
                <div key={name}>
                  <button type="button" onClick={()=>toggle(name)} style={{width:"100%",padding:".85rem 1rem",borderRadius:".8rem",border:`1.5px solid ${aktiv?G:"rgba(26,58,42,.15)"}`,background:aktiv?G:"#fff",color:aktiv?CREAM:G,cursor:gesperrt?"not-allowed":"pointer",opacity:gesperrt?.4:1,textAlign:"left",display:"flex",alignItems:"center",gap:".9rem",fontFamily:"'Inter',sans-serif"}}>
                    <span style={{fontSize:"1.5rem",flexShrink:0}}>{icon}</span>
                    <span style={{flex:1}}>
                      <span style={{display:"block",fontWeight:700,fontSize:".92rem",color:aktiv?LIME:G}}>{name}</span>
                      <span style={{display:"block",fontSize:".78rem",color:aktiv?"rgba(245,240,232,.7)":MUTED,marginTop:".15rem"}}>{text}</span>
                    </span>
                    <span style={{width:"1.8rem",height:"1.8rem",borderRadius:"50%",border:`1.5px solid ${aktiv?LIME:"rgba(26,58,42,.25)"}`,background:aktiv?LIME:"transparent",color:G,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".78rem",fontWeight:700,flexShrink:0}}>{aktiv?`${pos+1}.`:""}</span>
                  </button>
                  {name===EIGEN && aktiv && (
                    <div style={{marginTop:".5rem"}}>
                      <input style={{...s.input,borderColor:errors.eigen?"#c0392b":"rgba(26,58,42,.15)"}} value={eigenText} onChange={e=>setEigenText(e.target.value)} placeholder="z.B. Supermarkt, IT, Pflege, Polizei …" maxLength={100} />
                      {errors.eigen&&<div style={s.err}>{errors.eigen}</div>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <button onClick={submit} disabled={submitting} style={{width:"100%",padding:"1rem",background:G,color:LIME,border:"none",borderRadius:".8rem",fontFamily:"'Inter',sans-serif",fontSize:"1rem",fontWeight:700,cursor:"pointer",marginTop:".5rem",opacity:submitting?.5:1}}>
          {submitting?"Wird gespeichert…":"Anmeldung absenden →"}
        </button>
      </div>
    </div>
  );
}
