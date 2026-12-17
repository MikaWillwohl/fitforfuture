import React, { useState, useEffect } from "react";
import { WorkshopPage, BeyondSchoolPage, MentoringPage } from "./Pages";
import KooperationPage from "./KooperationPage";
import Anmeldung from "./Anmeldung";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_KEY
);

const COMPANY_DATA = [
  {name:"Stadtmüller Bedachungen GmbH",branche:"Dachdecker / Baustoffhandel",kategorie:"Handwerk / Bau",web:"https://www.stadtmueller-bedachungen.de"},
  {name:"Brenner GmbH Elektrotechnik",branche:"Elektrotechnik / Antriebstechnik",kategorie:"Handwerk / Technik",web:"https://www.brenner-gmbh.de"},
  {name:"GS Wärmesysteme GmbH",branche:"Heizung, Sanitär, Photovoltaik",kategorie:"Handwerk / Technik",web:"https://www.gs-waermesysteme.de"},
  {name:"SIMA-Bau Siegler GmbH",branche:"Metallbedachungen / Fassaden",kategorie:"Handwerk / Bau",web:"https://www.sima-bau.de"},
  {name:"rh Construction GmbH",branche:"Bauunternehmen / Innenausbau",kategorie:"Handwerk / Bau",web:"https://www.rhconstruction.de"},
  {name:"Köbig",branche:"Baustoffhandel",kategorie:"Handel",web:"https://www.koebig.de"},
  {name:"Bürstadt Furniture GmbH",branche:"Möbelproduktion",kategorie:"Industrie / Produktion",web:"https://www.buerstadt-furniture.de"},
  {name:"BASF",branche:"Chemieindustrie",kategorie:"Industrie / Produktion",web:"https://www.basf.com"},
  {name:"Autohaus Jakob & Morweiser",branche:"Autohaus / SEAT",kategorie:"Automotive",web:"https://www.jakob-morweiser.de"},
  {name:"Auto-Kohl GmbH",branche:"Autohaus / Opel",kategorie:"Automotive",web:"https://www.autokohl-buerstadt.de"},
  {name:"REWE Bürstadt",branche:"Lebensmitteleinzelhandel",kategorie:"Handel",web:"https://www.rewe.de"},
  {name:"Agrarmarkt Engert",branche:"Garten- & Tierfachmarkt",kategorie:"Handel",web:"https://www.agrarmarkt-engert.de"},
  {name:"Brillenschlange",branche:"Augenoptik",kategorie:"Handel",web:"https://www.brillenschlange-buerstadt.de"},
  {name:"Bäckerei Andreas Blüm",branche:"Bäckerei / Handwerk",kategorie:"Handel",web:"https://www.baeckerbluem.de"},
  {name:"Back- und Brauhaus Drayß",branche:"Gastronomie / Bäckerei",kategorie:"Gastronomie",web:"https://www.back-und-brauhaus.de"},
  {name:"VR Bank Ried-Überwald",branche:"Genossenschaftsbank",kategorie:"Finanz",web:"https://www.meinevrbank.de"},
  {name:"Sparkasse Worms-Alzey-Ried",branche:"Bank / Sparkasse",kategorie:"Finanz",web:"https://www.sparkasse-worms-alzey-ried.de"},
  {name:"R+V Versicherung",branche:"Versicherung",kategorie:"Finanz",web:"https://www.ruv.de"},
  {name:"Immowien GmbH",branche:"Immobilien / Makler",kategorie:"Finanz",web:"https://www.immowien.de"},
  {name:"Reisebüro Friedle",branche:"Tourismus",kategorie:"Tourismus",web:"https://www.reisebuero-friedle.de"},
  {name:"Kanzlei Sally Uhlmann",branche:"Rechtsanwältin & Notarin",kategorie:"Recht",web:"https://www.kanzleiuhlmann.de"},
  {name:"Kreisvolkshochschule Bergstraße",branche:"Erwachsenenbildung",kategorie:"Bildung / Soziales",web:"https://www.kvhs-bergstrasse.de"},
  {name:"Caritas Bürstadt",branche:"Soziale Arbeit",kategorie:"Bildung / Soziales",web:"https://www.caritas.de"},
  {name:"Mittendrin Bürstadt",branche:"Stadtentwicklung",kategorie:"Bildung / Soziales",web:"https://www.buerstadt-mittendrin.de"},
  {name:"Kita St. Peter Bürstadt",branche:"Kindertagesbetreuung",kategorie:"Bildung / Soziales",web:null},
];

const TEAM_MEMBERS = [
  {name:"Constantin Morweiser",li:"https://www.linkedin.com/in/constantin-morweiser-ab25bb2a2/"},
  {name:"Laurin Morweiser",li:"https://www.linkedin.com/in/laurin-morweiser-962015287/"},
  {name:"Yannick Ulpins",li:"https://www.linkedin.com/in/yannick-ulpins-university-mannheim-bwl/"},
  {name:"Lars Dommermuth",li:"https://www.linkedin.com/in/lars-dommermuth-8a1bb6363/"},
  {name:"Edgar Schwarze",li:null},
  {name:"Luisa Lurg",li:"https://www.linkedin.com/in/luisa-lurg-a20646382/"},
  {name:"Sophia Lurg",li:null},
  {name:"Franka Thierfelder",li:null},
  {name:"Julius Keinz",li:"https://www.linkedin.com/in/julius-keinz-25533630b/"},
  {name:"Anna Röß",li:null},
  {name:"Hannah Winkenbach",li:null},
  {name:"Philipp Reiber",li:"https://www.linkedin.com/in/philipp-reiber-9495132a9/"},
  {name:"Lea Habel",li:null},
  {name:"Luca Ost",li:null},
];

const G="#1a3a2a",LIME="#c8f060",CREAM="#f5f5f7",WARM="#ffffff",MUTED="#6e6e73";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{font-family:'Inter',sans-serif;background:${CREAM};color:${G};}
  ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:${CREAM}}::-webkit-scrollbar-thumb{background:rgba(26,58,42,.3);border-radius:3px}
  .nav{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:.9rem 5vw;background:rgba(255,255,255,.95);backdrop-filter:blur(12px);border-bottom:1px solid rgba(26,58,42,.1)}
  .nav-logo{display:flex;align-items:center;gap:.7rem;cursor:pointer}
  .nav-logo img{height:2.6rem;width:auto}
  .nav-logo-text{font-family:'Inter',sans-serif;font-size:1.25rem;font-weight:800;letter-spacing:-.02em;color:${G}}
  .nav-links{display:flex;gap:1.5rem}
  .nav-link{font-size:.82rem;font-weight:500;letter-spacing:.04em;text-transform:uppercase;color:${MUTED};cursor:pointer;border:none;background:none;transition:color .2s;padding:.3rem 0}
  .nav-link:hover{color:${G}}
  .nav-cta{background:${G};color:${LIME};padding:.5rem 1.2rem;border-radius:2rem;font-size:.8rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;border:none;cursor:pointer;transition:all .2s}
  .nav-cta:hover{background:#2d5c41;transform:translateY(-1px)}
  .page{padding-top:4.5rem;min-height:100vh}
  .hero{background:#fff;display:grid;grid-template-columns:1fr 1fr;min-height:calc(100vh - 4.5rem)}
  .hero-l{display:flex;flex-direction:column;justify-content:center;padding:5vw 4vw 5vw 8vw}
  .hero-h1{font-family:'Inter',sans-serif;font-size:clamp(2.5rem,4.5vw,4.8rem);line-height:1.06;letter-spacing:-.02em;color:${G};margin-bottom:1.2rem}
  .hero-h1 em{font-style:normal;color:#0b8a4a}
  .hero-name{font-size:clamp(2.9rem,5.4vw,5.4rem);font-weight:900;color:${G};line-height:1;letter-spacing:-.045em;margin-bottom:.7rem}
  .hero-sub{font-size:1rem;line-height:1.7;color:${MUTED};max-width:42ch;margin-bottom:2rem}
  .hero-btns{display:flex;gap:.8rem;flex-wrap:wrap}
  .btn-primary{background:${G};color:${LIME};padding:.8rem 1.6rem;border-radius:2rem;font-size:.88rem;font-weight:700;border:none;cursor:pointer;transition:all .2s}
  .btn-primary:hover{background:#2d5c41;transform:translateY(-2px);box-shadow:0 8px 24px rgba(26,58,42,.2)}
  .btn-secondary{background:transparent;color:${G};padding:.8rem 1.6rem;border-radius:2rem;font-size:.88rem;font-weight:600;border:1.5px solid ${G};cursor:pointer;transition:all .2s}
  .btn-secondary:hover{background:${G};color:${LIME}}
  .hero-stats{display:flex;gap:2rem;margin-top:2.5rem;padding-top:2rem;border-top:1px solid rgba(26,58,42,.12)}
  .stat-n{font-family:'Inter',sans-serif;font-size:2.4rem;font-weight:800;letter-spacing:-.03em;color:${G};line-height:1}
  .stat-n span{color:#0b8a4a}
  .stat-l{font-size:.76rem;color:${MUTED};margin-top:.25rem}
  .hero-r{display:flex;flex-direction:column;padding:2.5rem 5vw 2.5rem 1vw}
  .hero-photo{width:100%;flex:1;min-height:420px;height:0;object-fit:cover;display:block;border-radius:1.25rem}
  .hero-cap{padding:1.3rem .2rem 0}
  .hero-quote{font-size:clamp(1.05rem,1.45vw,1.35rem);font-weight:700;color:${G};line-height:1.35;letter-spacing:-.01em;margin-bottom:.4rem}
  .hero-quote-attr{font-size:.85rem;color:${MUTED}}
  .section{padding:5rem 8vw}
  .section.dark{background:${G}}
  .section.warm{background:${WARM}}
  .section-label{font-size:.7rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#0b8a4a;margin-bottom:.8rem}
  .section.dark .section-label{color:rgba(200,240,96,.55)}
  .section-h2 em{font-style:normal!important;color:#0b8a4a}
  .section.dark .section-h2 em{color:${LIME}}
  .plan{background:${LIME};padding:5rem 8vw;display:flex;align-items:center;justify-content:space-between;gap:3rem}
  .plan-t{font-size:clamp(2.6rem,7.4vw,6.6rem);font-weight:900;letter-spacing:-.05em;line-height:1.04;display:inline-grid;justify-items:end;white-space:nowrap}
  .plan-t .alt{color:rgba(26,58,42,.32)}
  .plan-t b{color:#0b8a4a;font-weight:900}
  .plan-s{max-width:30ch;font-size:1.05rem;line-height:1.6;color:${G}}
  .plan-s button{margin-top:1.4rem}
  .section-h2{font-family:'Inter',sans-serif;font-size:clamp(1.8rem,3vw,3rem);color:${G};line-height:1.15;letter-spacing:-.02em;margin-bottom:1rem}
  .section.dark .section-h2{color:#fff}
  .section-lead{font-size:.95rem;line-height:1.75;color:${MUTED};max-width:58ch;margin-bottom:3rem}
  .section.dark .section-lead{color:rgba(255,255,255,.6)}
  .accordion{display:flex;flex-direction:column;gap:.8rem;margin-top:1rem}
  .acc-item{background:#fff;border-radius:1.2rem;border:1px solid rgba(26,58,42,.08);overflow:hidden;transition:box-shadow .2s}
  .acc-item.open{box-shadow:0 8px 30px rgba(26,58,42,.1)}
  .acc-header{display:flex;align-items:center;justify-content:space-between;padding:1.4rem 1.8rem;cursor:pointer;user-select:none}
  .acc-header:hover{background:rgba(26,58,42,.02)}
  .acc-title{display:flex;align-items:center;gap:1rem;font-weight:700;font-size:1rem;color:${G}}
  .acc-icon{font-size:1.6rem}
  .acc-arrow{font-size:1.2rem;color:${MUTED};transition:transform .3s;flex-shrink:0}
  .acc-item.open .acc-arrow{transform:rotate(180deg)}
  .acc-body{padding:0 1.8rem 1.8rem;display:none}
  .acc-item.open .acc-body{display:block}
  .acc-text{font-size:.9rem;line-height:1.75;color:${MUTED};margin-bottom:1.2rem}
  .acc-photo{width:100%;border-radius:.8rem;object-fit:cover;max-height:300px;margin-top:1rem}
  .acc-steps{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1rem}
  .acc-step{background:${G};color:${LIME};padding:.4rem .9rem;border-radius:2rem;font-size:.78rem;font-weight:600}
  .acc-highlights{display:grid;grid-template-columns:repeat(3,1fr);gap:.8rem;margin-top:1.2rem}
  .acc-hl{background:rgba(26,58,42,.04);border-radius:.8rem;padding:1rem;text-align:center}
  .acc-hl-num{font-family:'Inter',sans-serif;font-size:2rem;color:${G};line-height:1}
  .acc-hl-l{font-size:.75rem;color:${MUTED};margin-top:.2rem}
  .team-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;margin-top:2rem}
  .team-card{background:#fff;border-radius:1.2rem;padding:2rem;text-align:center;border:1px solid rgba(26,58,42,.07);transition:transform .2s}
  .team-card:hover{transform:translateY(-3px)}
  .team-avatar{width:80px;height:80px;border-radius:50%;background:${G};display:flex;align-items:center;justify-content:center;font-family:'Inter',sans-serif;font-size:2rem;color:${LIME};margin:0 auto 1rem}
  .team-name{font-weight:700;font-size:1rem;color:${G};margin-bottom:.3rem}
  .team-role{font-size:.82rem;color:${MUTED}}
  .team-members-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:.9rem;margin-top:1.5rem}
  .team-member-card{background:#fff;border-radius:1rem;padding:1.2rem 1rem;text-align:center;border:1px solid rgba(26,58,42,.07);transition:transform .2s}
  .team-member-card:hover{transform:translateY(-2px)}
  .stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:1.2rem;margin-bottom:3rem}
  .stat-card{background:#fff;border-radius:1.2rem;padding:1.8rem 1.5rem;text-align:center;border:1px solid rgba(26,58,42,.06);transition:transform .2s}
  .stat-card:hover{transform:translateY(-3px)}
  .stat-card.accent{background:${G}}
  .stat-card.accent .ec-n{color:${LIME}}
  .stat-card.accent .ec-l{color:rgba(255,255,255,.55)}
  .ec-n{font-family:'Inter',sans-serif;font-size:3.2rem;font-weight:800;letter-spacing:-.04em;color:${G};line-height:1}
  .ec-l{font-size:.78rem;color:${MUTED};margin-top:.4rem;line-height:1.4}
  .winwin{background:linear-gradient(135deg,#0b8a4a,${G} 60%);border-radius:1.4rem;padding:2.5rem 3rem;display:flex;align-items:center;gap:3rem;margin-top:2rem}
  .winwin-text h3{font-family:'Inter',sans-serif;font-size:1.6rem;color:#fff;margin-bottom:.7rem}
  .winwin-text p{font-size:.87rem;color:rgba(255,255,255,.65);line-height:1.65}
  .winwin-badges{display:flex;flex-direction:column;gap:.6rem;flex-shrink:0}
  .wbadge{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:.5rem;padding:.5rem 1rem;font-size:.8rem;color:#fff;font-weight:600;white-space:nowrap}
  .kontakt-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center}
  .kontakt-item{display:flex;align-items:center;gap:1rem;margin-bottom:1.2rem}
  .kontakt-icon{width:2.5rem;height:2.5rem;background:rgba(255,255,255,.1);border-radius:.6rem;display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0}
  .kontakt-label{font-size:.75rem;color:rgba(255,255,255,.6);margin-bottom:.15rem}
  .kontakt-val{font-weight:600;color:#fff;font-size:.9rem}
  .kontakt-right{background:rgba(255,255,255,.07);border-radius:1.4rem;padding:2.5rem;text-align:center}
  .kontakt-right h3{font-family:'Inter',sans-serif;font-size:1.8rem;color:#fff;margin-bottom:.8rem}
  .kontakt-right p{font-size:.88rem;color:rgba(255,255,255,.6);margin-bottom:1.5rem;line-height:1.6}
  .kontakt-right .btn-primary{background:${LIME};color:${G}}
  .hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;border:none;background:none;padding:.4rem}
  .hamburger span{display:block;width:22px;height:2px;background:#1a3a2a;border-radius:2px;transition:transform .25s,opacity .25s}
  .mob-menu{display:none;position:fixed;top:3.8rem;left:0;right:0;background:#f5f5f7;border-bottom:2px solid rgba(26,58,42,.12);padding:1.2rem 6vw 1.6rem;z-index:200;flex-direction:column;gap:0;box-shadow:0 4px 20px rgba(26,58,42,.1)}
  .mob-menu.open{display:flex}
  .mob-link{font-size:.95rem;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:#1a3a2a;cursor:pointer;border:none;background:none;padding:.85rem 0;border-bottom:1px solid rgba(26,58,42,.07);text-align:left;width:100%;transition:color .15s}
  .mob-link:hover{color:#0b8a4a}
  .mob-cta{background:#1a3a2a;color:#c8f060;padding:.85rem;border-radius:2rem;font-size:.9rem;font-weight:700;border:none;cursor:pointer;margin-top:.9rem;width:100%}
  .news-banner{display:flex;align-items:center;gap:.7rem;width:100%;border:none;cursor:pointer;background:${LIME};color:${G};padding:.7rem 5vw;font-family:'Inter',sans-serif;font-size:.86rem;text-align:left}
  .news-banner:hover{background:#d4f57a}
  .news-pill{background:${G};color:${LIME};font-size:.66rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:.22rem .55rem;border-radius:2rem;flex-shrink:0}
  .news-text{flex:1;line-height:1.35}
  .news-sub{font-weight:500}
  .news-arrow{font-weight:800;font-size:1.05rem;flex-shrink:0}
  .news-card{margin-top:1.8rem;background:#fff;border:1.5px solid rgba(11,138,74,.35);border-radius:1.2rem;padding:1.3rem 1.4rem;max-width:440px;box-shadow:0 10px 30px rgba(26,58,42,.08)}
  .news-card-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:.6rem}
  .news-card-label{font-size:.72rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#0b8a4a}
  .news-card-count{background:${G};color:${LIME};font-size:.72rem;font-weight:700;padding:.25rem .65rem;border-radius:2rem}
  .news-card-title{font-size:1rem;font-weight:700;color:${G}}
  .news-card-date{font-size:1.7rem;font-weight:800;color:${G};letter-spacing:-.02em;line-height:1.15;margin:.15rem 0 .7rem}
  .news-card-facts{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:1rem}
  .news-card-facts span{background:rgba(26,58,42,.06);color:${G};font-size:.74rem;font-weight:600;padding:.3rem .65rem;border-radius:2rem}
  .news-card-btn{width:100%;background:${G};color:${LIME};border:none;border-radius:2rem;padding:.75rem;font-family:'Inter',sans-serif;font-size:.9rem;font-weight:700;cursor:pointer}
  .team-photo{border-radius:50%;object-fit:cover;display:block;margin:0 auto 1rem;border:3px solid ${LIME}}
  .gallery{display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:260px 260px;gap:1rem;margin-top:2rem}
  .gallery img{width:100%;height:100%;object-fit:cover;border-radius:1.2rem}
  .gallery img:first-child{grid-row:1 / 3}
  .kat-filter{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.5rem}
  .sticky-cta{display:none}
  @media(max-width:820px){
    html,body{overflow-x:hidden}
    .news-banner{padding:.65rem 5vw;font-size:.8rem}
    .news-sub{display:block;font-size:.74rem}
    .news-dot{display:none}
    .news-card{max-width:100%;margin-top:1.4rem}
    .news-card-date{font-size:1.45rem}
    .hero-l{padding:1.8rem 5vw 2rem!important}
    .hero-btns{flex-direction:column}
    .hero-btns button{width:100%;padding:.9rem 1rem}
    .hero-stats{display:grid!important;grid-template-columns:repeat(3,1fr);gap:.5rem!important;margin-top:1.6rem;padding-top:0;border-top:none}
    .hero-stats>div{background:#fff;border-radius:.9rem;padding:.8rem .4rem;text-align:center;border:1px solid rgba(26,58,42,.07)}
    .stat-n{font-size:1.6rem}
    .stat-l{font-size:.66rem}
    .hero-r{padding:0 5vw 2.2rem}
    .hero-photo{flex:none;height:auto;min-height:0;aspect-ratio:4/3}
    .hero-quote{font-size:.95rem}
    .plan{flex-direction:column;align-items:flex-start;padding:3rem 5vw;gap:1.5rem}
    .plan-t{font-size:15.5vw}
    .section-h2{font-size:1.65rem}
    .section-lead{margin-bottom:1.6rem;font-size:.9rem}
    .acc-header{padding:1.1rem 1.2rem}
    .acc-body{padding:0 1.2rem 1.4rem}
    .acc-title{font-size:.92rem;gap:.7rem}
    .team-grid{gap:.7rem;margin-top:1.2rem}
    .team-card{display:grid;grid-template-columns:72px 1fr;grid-template-rows:auto auto auto;column-gap:1rem;align-items:center;text-align:left;padding:1rem 1.1rem}
    .team-card .team-photo,.team-card .team-avatar{width:72px!important;height:72px!important;margin:0;grid-row:1 / 4}
    .team-card .team-name{margin:0}
    .team-card a{justify-self:start;margin-top:.35rem!important}
    .gallery{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:.7rem;margin:1.4rem -5vw 0;padding:0 5vw .4rem;-webkit-overflow-scrolling:touch}
    .gallery img{flex:0 0 78%;height:300px;scroll-snap-align:center}
    .kat-filter{flex-wrap:nowrap;overflow-x:auto;margin:0 -5vw 1.2rem;padding:0 5vw .3rem;-webkit-overflow-scrolling:touch}
    .kat-filter button{flex-shrink:0}
    .ec-n{font-size:2.4rem}
    .stat-card{padding:1.3rem 1rem}
    .kontakt-right{padding:1.8rem 1.3rem}
    .sticky-cta{display:block;position:fixed;left:5vw;right:5vw;bottom:calc(1rem + env(safe-area-inset-bottom));z-index:150;background:${G};color:${LIME};border:none;border-radius:2rem;padding:.95rem;font-family:'Inter',sans-serif;font-size:.95rem;font-weight:700;box-shadow:0 10px 30px rgba(26,58,42,.35);cursor:pointer}
    .has-sticky{padding-bottom:5rem}
    .nav-links{display:none}
    .nav-cta{display:none}
    .hamburger{display:flex}
    .hero{grid-template-columns:1fr}
    .hero-l{padding:2.5rem 5vw}
    .hero-stats{gap:1rem;flex-wrap:wrap}
    .stats-row{grid-template-columns:1fr 1fr}
    .team-grid{grid-template-columns:1fr}
    .team-members-grid{grid-template-columns:1fr 1fr}
    .kontakt-grid{grid-template-columns:1fr}
    .winwin{flex-direction:column;gap:1.2rem;padding:1.5rem}
    .section{padding:2.5rem 5vw}
    .acc-highlights{grid-template-columns:1fr 1fr}
    .mob-companies{grid-template-columns:1fr 1fr!important}
  }
  @media(max-width:500px){
    .acc-highlights{grid-template-columns:1fr}
    .mob-companies{grid-template-columns:1fr!important}
    .team-members-grid{grid-template-columns:1fr 1fr}
  }
`;

const COMPANIES = ["Stadtmüller","ElektroBrenner","Rewe","Agrarmarkt Engert","Köbig","Furniture","Rechtsanwalt","BASF","Back- und Brauhaus Drayß","Autohaus Jakob und Morweiser","Autohaus Kohl","Reisebüro","Immowien","Versicherung","Persönlichkeitsworkshop","Finanzworkshop","Bewerbungscoaching","RhConstruction","Brillenschlange","Caritas","Mittendrin","Kita St. Peter","Sima Bau","Demokratieworkshop","GS Wärmesysteme","Bäcker Blüm","VR Bank","Sparkasse","KVHS Workshops"];

// ── Aktuelle Workshop-Wochen ─────────────────────────────
const WW_START = new Date(2027,0,18);
const WW_END = new Date(2027,0,29,23,59);
const WW_LABEL = "18.–29. Januar 2027";
function wwStatus() {
  const now = new Date();
  if (now > WW_END) return null;
  if (now >= WW_START) return { live:true, tage:0 };
  const tage = Math.ceil((WW_START - now) / 86400000);
  return { live:false, tage };
}

function NewsBanner({ onAnmeldung }) {
  const st = wwStatus();
  if (!st) return null;
  return (
    <button className="news-banner" onClick={onAnmeldung}>
      <span className="news-pill">Neu</span>
      <span className="news-text"><strong>Workshop-Wochen {WW_LABEL}</strong><span className="news-sub"><span className="news-dot"> · </span>{st.live ? "läuft gerade" : "Anmeldung offen"}</span></span>
      <span className="news-arrow">→</span>
    </button>
  );
}

function NewsCard({ onAnmeldung }) {
  const st = wwStatus();
  if (!st) return null;
  return (
    <div className="news-card">
      <div className="news-card-top">
        <span className="news-card-label">📣 News</span>
        <span className="news-card-count">{st.live ? "Läuft gerade" : st.tage===1 ? "noch 1 Tag" : `noch ${st.tage} Tage`}</span>
      </div>
      <div className="news-card-title">Neue Workshop-Wochen</div>
      <div className="news-card-date">{WW_LABEL}</div>
      <div className="news-card-facts">
        <span>3 Workshops pro Person</span><span>5 Bereiche + eigener Wunsch</span>
      </div>
      <button className="news-card-btn" onClick={onAnmeldung}>Jetzt Platz sichern →</button>
    </div>
  );
}

function Avatar({ src, initial, size }) {
  const [ok, setOk] = useState(!!src);
  if (src && ok) return <img src={src} alt="" onError={()=>setOk(false)} className="team-photo" style={{width:size,height:size}} />;
  return <div className="team-avatar" style={{width:size,height:size}}>{initial}</div>;
}

function AccordionItem({ icon, title, children, id }) {
  const [open, setOpen] = useState(false);
  return (
    <div id={id} className={`acc-item${open?" open":""}`}>
      <div className="acc-header" onClick={() => setOpen(!open)}>
        <div className="acc-title"><span className="acc-icon">{icon}</span>{title}</div>
        <span className="acc-arrow">▾</span>
      </div>
      <div className="acc-body">{children}</div>
    </div>
  );
}

const KAT_COLORS = {
  "Handwerk / Bau":["#fef3c7","#92400e"],
  "Handwerk / Technik":["#dbeafe","#1e40af"],
  "Industrie / Produktion":["#f3e8ff","#6b21a8"],
  "Automotive":["#fee2e2","#991b1b"],
  "Handel":["#d1fae5","#065f46"],
  "Gastronomie":["#ffedd5","#9a3412"],
  "Finanz":["#e0f2fe","#0c4a6e"],
  "Tourismus":["#fce7f3","#831843"],
  "Recht":["#f0fdf4","#14532d"],
  "Bildung / Soziales":["#ede9fe","#4c1d95"],
};

const KATEGORIEN = ["Alle","Handwerk / Bau","Handwerk / Technik","Industrie / Produktion","Automotive","Handel","Gastronomie","Finanz","Tourismus","Recht","Bildung / Soziales"];

function CompanyGrid() {
  const [aktiv, setAktiv] = React.useState("Alle");
  const filtered = aktiv === "Alle" ? COMPANY_DATA : COMPANY_DATA.filter(c => c.kategorie === aktiv);
  return (
    <div>
      <div className="kat-filter">
        {KATEGORIEN.map(k=>(
          <button key={k} onClick={()=>setAktiv(k)} style={{padding:".35rem .9rem",borderRadius:"2rem",fontSize:".78rem",fontWeight:600,border:"1.5px solid",borderColor:aktiv===k?"#1a3a2a":"rgba(26,58,42,.15)",background:aktiv===k?"#1a3a2a":"#fff",color:aktiv===k?"#c8f060":"#6e6e73",cursor:"pointer",transition:"all .18s"}}>{k}</button>
        ))}
      </div>
      <div className="mob-companies" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1rem"}}>
        {filtered.map(co=>{
          const [bg,text] = KAT_COLORS[co.kategorie]||["#f3f4f6","#374151"];
          return (
            <div key={co.name} style={{background:"#fff",borderRadius:"1.2rem",padding:"1.4rem",border:"1px solid rgba(26,58,42,.07)",display:"flex",flexDirection:"column",gap:".6rem",transition:"transform .2s",cursor:"default"}}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-3px)"}
              onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:".5rem"}}>
                <div style={{fontWeight:700,fontSize:".9rem",color:G,lineHeight:1.3}}>{co.name}</div>
                <span style={{background:bg,color:text,padding:".2rem .6rem",borderRadius:"2rem",fontSize:".68rem",fontWeight:700,flexShrink:0,whiteSpace:"nowrap"}}>{co.kategorie}</span>
              </div>
              <div style={{fontSize:".8rem",color:MUTED}}>{co.branche}</div>
              {co.web
                ? <a href={co.web} target="_blank" rel="noopener noreferrer" style={{fontSize:".76rem",fontWeight:600,color:"#0b8a4a",textDecoration:"none",marginTop:"auto"}}>Website besuchen →</a>
                : <span style={{fontSize:".76rem",color:"rgba(26,58,42,.25)",marginTop:"auto"}}>–</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HomePage({ onAnmeldung, onPage }) {
  return (
    <div>
      <div className="hero">
        <div className="hero-l">
          <div style={{display:"flex",alignItems:"center",gap:".6rem",marginBottom:"1.5rem"}}><div style={{width:"2px",height:"2rem",background:"#0b8a4a"}}></div><span style={{fontSize:".78rem",fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",color:"#0b8a4a"}}>Bürstadt · Kreis Bergstraße</span></div>
          <div className="hero-name">FitForFuture</div>
          <h1 className="hero-h1" style={{fontSize:"clamp(1.35rem,2.1vw,2.1rem)",whiteSpace:"nowrap"}}>Aus kein Plan wird <em>mein Plan.</em></h1>
          <p className="hero-sub">Wir verbinden Schülerinnen und Schüler mit lokalen Unternehmen – praxisnah, auf Augenhöhe und mit echtem Mehrwert.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={onAnmeldung}>Jetzt anmelden →</button>
            <button className="btn-secondary" onClick={() => document.getElementById("sec-programm")?.scrollIntoView({behavior:"smooth"})}>Unser Programm</button>
          </div>
          <NewsCard onAnmeldung={onAnmeldung} />
          <div className="hero-stats">
            <div><div className="stat-n">40<span>+</span></div><div className="stat-l">Partnerunternehmen</div></div>
            <div><div className="stat-n">280<span>+</span></div><div className="stat-l">Schüler erreicht</div></div>
            <div><div className="stat-n">17</div><div className="stat-l">Teammitglieder</div></div>
          </div>
        </div>
        <div className="hero-r">
          <img className="hero-photo" src="/ger.jpg" alt="Schüler arbeitet mit einem Ausbilder an der Werkbank" />
          <div className="hero-cap">
            <p className="hero-quote">„Oft muss man nicht wegziehen – der richtige Beruf ist direkt vor der Haustür.“</p>
            <p className="hero-quote-attr">FitForFuture Gründer</p>
          </div>
        </div>
      </div>

      <div className="section" id="sec-programm">
        <div className="section-label">Unser Programm</div>
        <h2 className="section-h2">Alles was du <em style={{fontStyle:"italic"}}>wissen musst</em></h2>
        <p className="section-lead">FitForFuture besteht aus drei Säulen – klappe auf um mehr zu erfahren.</p>
        <div className="accordion">
          <AccordionItem icon="🏭" title="Unternehmens-Workshops" id="acc-workshop">
            <p className="acc-text">Zu Beginn des Schuljahres stellen wir uns in jeder Klasse vor und erklären das Projekt. Danach wählen Schülerinnen und Schüler ihre drei Wunschbereiche und nehmen an drei Workshops teil. Wir holen sie von der Schule ab, begleiten sie den ganzen Tag und bringen sie wieder zurück.</p>
            <p className="acc-text">Keine Firmenbesichtigung – sondern echte Praxis: Werkzeuge anfassen, mit Azubis reden, selbst ausprobieren. Weil man nur so herausfindet, ob ein Beruf wirklich passt.</p>
            <img className="acc-photo" src="/foto4.jpg" alt="Workshop" />
            <div className="acc-steps">
              <span className="acc-step">Klassenvorstellung</span>
              <span className="acc-step">Anmeldung (3 Wünsche)</span>
              <span className="acc-step">Abholung an der Schule</span>
              <span className="acc-step">Praxis im Unternehmen</span>
              <span className="acc-step">Rückkehr & Feedback</span>
            </div>
            <div className="acc-highlights" style={{marginTop:"1.2rem"}}>
              <div className="acc-hl"><div className="acc-hl-num">18</div><div className="acc-hl-l">Workshops 2025</div></div>
              <div className="acc-hl"><div className="acc-hl-num">3–8</div><div className="acc-hl-l">Schüler pro Gruppe</div></div>
              <div className="acc-hl"><div className="acc-hl-num">40+</div><div className="acc-hl-l">Partnerunternehmen</div></div>
            </div>
          </AccordionItem>
          <AccordionItem icon="✨" title="Beyond-School-Workshops" id="acc-beyond">
            <p className="acc-text">Das Schulsystem deckt nicht alles ab. Deshalb bieten wir ergänzende Workshops zu Themen an, die fürs Leben wirklich wichtig sind – aber im Unterricht oft fehlen.</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:".7rem",marginTop:"1rem"}}>
              {[["💰","Finanzworkshop","Konten, Steuern, Altersvorsorge"],["🧠","Persönlichkeitsworkshop","Stärken erkennen & nutzen"],["🏛️","Demokratieworkshop","Im Landtag vor Ort"],["📝","Bewerbungsworkshop","Anschreiben, Lebenslauf, Interview"],["👔","Style-Workshop","Auftreten & erste Wirkung"]].map(([ic,t,d])=>(
                <div key={t} style={{background:"rgba(26,58,42,.04)",borderRadius:".8rem",padding:"1rem",display:"flex",gap:".7rem",alignItems:"flex-start"}}>
                  <span style={{fontSize:"1.4rem"}}>{ic}</span>
                  <div><div style={{fontWeight:700,fontSize:".88rem",color:G,marginBottom:".2rem"}}>{t}</div><div style={{fontSize:".78rem",color:MUTED}}>{d}</div></div>
                </div>
              ))}
            </div>
          </AccordionItem>
          <AccordionItem icon="💬" title="Mentoring-Programm" id="acc-mentoring">
            <p className="acc-text">Mentoren aus unserem Netzwerk begleiten Schülerinnen und Schüler über einen längeren Zeitraum individuell – als persönliche Ansprechpartner auf Augenhöhe.</p>
            <p className="acc-text">Sie geben Einblicke in ihren eigenen Werdegang, helfen bei Bewerbungen, Studien- und Berufswahl und stehen bei persönlichen Fragen zur Seite. Denn Mentoring ist mehr als Wissensweitergabe – es ist ein echter Perspektivwechsel.</p>
            <div style={{background:G,borderRadius:"1rem",padding:"1.5rem",marginTop:"1.2rem"}}>
              <p style={{fontFamily:"'Inter',sans-serif",fontSize:"1.3rem",color:"#fff",fontStyle:"italic",lineHeight:1.5}}>"Du wirst gesehen. Du wirst begleitet. Du bist wichtig."</p>
              <p style={{fontSize:".78rem",color:"rgba(255,255,255,.45)",marginTop:".5rem",letterSpacing:".06em",textTransform:"uppercase"}}>— FitForFuture Mentoring</p>
            </div>
          </AccordionItem>
          <AccordionItem icon="📊" title="Über das Projekt">
            <p className="acc-text">FitForFuture wurde von drei Freunden gegründet, die gemeinsam die Grundschule besucht und 2023 ihr Abitur in Lampertheim absolviert haben. Dank der Unterstützung von Rüdiger Engert und der Bürgerstiftung Bürstadt konnten wir unser Herzensprojekt umsetzen.</p>
            <p className="acc-text">Im ersten Zyklus 2025 haben wir 18 Workshops mit über 400 Anmeldungen bei rund 280 Schülerinnen und Schülern durchgeführt. Die nächsten Workshop-Wochen finden vom 18. bis 29. Januar 2027 statt.</p>
            <img className="acc-photo" src="/foto1.jpg" alt="Präsentation" style={{marginTop:"1rem"}} />
          </AccordionItem>
        </div>
      </div>

      <div className="section warm">
        <div className="section-label">Wer wir sind</div>
        <h2 className="section-h2">Das <em style={{fontStyle:"italic"}}>Team</em></h2>
        <p className="section-lead">Drei Freunde aus Bürstadt, die etwas verändern wollen – und 14 Teammitglieder, die das möglich machen.</p>
        <div className="team-grid">
          {[["M","Mika Willwohl","https://www.linkedin.com/in/mika-willwohl-7b0b98193","/team/mika-willwohl.jpg"],["B","Mika Back","https://www.linkedin.com/in/mika-back-057b47286","/team/mika-back.jpg"],["L","Luigi Imperato","https://www.linkedin.com/in/luigi-flavio-imperato-2462292a9","/team/luigi-imperato.jpg"]].map(([a,n,r,img])=>(
            <div className="team-card" key={n}>
              <Avatar src={img} initial={a} size={96} />
              <div className="team-name">{n}</div>
              <div className="team-role">Gründer</div>
              {r && <a href={r} target="_blank" rel="noopener noreferrer" style={{display:"inline-block",marginTop:".6rem",background:"#0077b5",color:"#fff",padding:".3rem .8rem",borderRadius:"2rem",fontSize:".75rem",fontWeight:600,textDecoration:"none"}}>LinkedIn →</a>}
            </div>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"1rem",margin:"2.5rem 0 1.5rem"}}>
          <div style={{flex:1,height:"1px",background:"rgba(26,58,42,.1)"}}></div>
          <span style={{fontSize:".7rem",fontWeight:700,letterSpacing:".12em",textTransform:"uppercase",color:MUTED}}>Teammitglieder</span>
          <div style={{flex:1,height:"1px",background:"rgba(26,58,42,.1)"}}></div>
        </div>
        <div className="team-members-grid">
          {TEAM_MEMBERS.map(({name,li})=>{
            const ini=name.split(" ").map(w=>w[0]).join("").slice(0,2);
            return (
              <div className="team-member-card" key={name}>
                <div style={{width:48,height:48,borderRadius:"50%",background:"rgba(26,58,42,.06)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",fontWeight:700,color:G,margin:"0 auto .65rem"}}>{ini}</div>
                <div style={{fontWeight:600,fontSize:".85rem",color:G,lineHeight:1.3,marginBottom:".25rem"}}>{name}</div>
                <div style={{fontSize:".75rem",color:MUTED}}>Teammitglied</div>
                {li && <a href={li} target="_blank" rel="noopener noreferrer" style={{display:"inline-block",marginTop:".5rem",background:"#0077b5",color:"#fff",padding:".2rem .65rem",borderRadius:"2rem",fontSize:".7rem",fontWeight:600,textDecoration:"none"}}>LinkedIn →</a>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="section warm">
        <div className="section-label">Unsere Partner</div>
        <h2 className="section-h2">40+ Unternehmen <em style={{fontStyle:"italic"}}>aus der Region</em></h2>
        <p className="section-lead">Lokale Betriebe die ausbilden, duale Studiengänge anbieten und echte Chancen eröffnen – direkt vor der Haustür.</p>
        <CompanyGrid />
      </div>

      <div className="section">
        <div className="section-label">Einblicke</div>
        <h2 className="section-h2">FitForFuture <em style={{fontStyle:"italic"}}>in Aktion</em></h2>
        <div className="gallery">
          <img src="/F.jpg" alt="FitForFuture Workshop" loading="lazy" />
          <img src="/rewe.jpg" alt="REWE Workshop" loading="lazy" />
          <img src="/Lui.jpg" alt="Team" loading="lazy" />
          <img src="/ger.jpg" alt="Workshop Praxis" loading="lazy" />
          <img src="/foto4.jpg" alt="Praxis" loading="lazy" />
        </div>
      </div>

      <div className="section">
        <div className="section-label">Zahlen & Erfolge</div>
        <h2 className="section-h2">Was wir bisher <em style={{fontStyle:"italic"}}>erreicht haben</em></h2>
        <div className="stats-row">
          <div className="stat-card accent"><div className="ec-n">18</div><div className="ec-l">Workshops Zyklus 1 / 2025</div></div>
          <div className="stat-card"><div className="ec-n">400+</div><div className="ec-l">Anmeldungen seit 2024</div></div>
          <div className="stat-card"><div className="ec-n">280+</div><div className="ec-l">Teilnehmende Schüler</div></div>
          <div className="stat-card"><div className="ec-n">40+</div><div className="ec-l">Partnerunternehmen</div></div>
        </div>
        <div className="winwin">
          <div className="winwin-text" style={{flex:1}}>
            <h3>Eine echte Win-Win-Situation</h3>
            <p>Durch die Workshops wurden bereits längere Praktika vereinbart. Die Hemmschwelle sinkt – erste Kontakte entstehen, Bewerbungen folgen. Unternehmen die Azubis suchen profitieren genauso wie die Schüler selbst.</p>
          </div>
          <div className="winwin-badges">
            <div className="wbadge">✓ Schüler profitieren</div>
            <div className="wbadge">✓ Unternehmen profitieren</div>
            <div className="wbadge">✓ Region profitiert</div>
          </div>
        </div>
      </div>

      <div className="plan">
        <div className="plan-t"><span className="alt">Kein Plan.</span><span><b>M</b>ein Plan.</span></div>
        <div className="plan-s">Probier in drei Workshops aus, was zu dir passt. Wir holen dich an der Schule ab.<br/><button className="btn-primary" onClick={onAnmeldung}>Jetzt anmelden →</button></div>
      </div>

      <div className="section dark" id="sec-kontakt">
        <div className="section-label">Kontakt</div>
        <h2 className="section-h2">Schreib uns <em style={{fontStyle:"italic"}}>einfach</em></h2>
        <div className="kontakt-grid">
          <div>
            <p className="section-lead">Ob Schüler, Elternteil, Lehrer oder Unternehmen – schreib uns einfach. Wir freuen uns!</p>
            <div className="kontakt-item">
              <div className="kontakt-icon">📧</div>
              <div><div className="kontakt-label">E-Mail</div><div className="kontakt-val">fit4future2024@outlook.de</div></div>
            </div>
            <div className="kontakt-item">
              <div className="kontakt-icon">📱</div>
              <div><div className="kontakt-label">Telefon / WhatsApp</div><div className="kontakt-val">015224932896</div></div>
            </div>
            <div className="kontakt-item">
              <div className="kontakt-icon">📍</div>
              <div><div className="kontakt-label">Standort</div><div className="kontakt-val">Bürstadt, Kreis Bergstraße</div></div>
            </div>
            <div className="kontakt-item">
              <div className="kontakt-icon">🏫</div>
              <div><div className="kontakt-label">Partnerschule</div><div className="kontakt-val">Erich-Kästner-Schule Bürstadt</div></div>
            </div>
          </div>
          <div className="kontakt-right">
            <h3>Mach mit!</h3>
            <p>Sichere dir deinen Workshop-Platz oder werde Partner – wir melden uns schnell!</p>
            <button className="btn-primary" onClick={onAnmeldung} style={{fontSize:"1rem",padding:".9rem 2rem"}}>Jetzt anmelden →</button>
          </div>
        </div>
      </div>

      <div style={{background:"#12291e",padding:"2rem 8vw",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:".7rem"}}>
          <img src="/logo-f3-dunkel.svg" alt="FitForFuture Logo" style={{height:"2.4rem"}} />
          <span style={{fontFamily:"'Inter',sans-serif",color:"#fff",fontSize:"1.1rem",fontWeight:800}}>FitForFuture<span style={{display:"block",fontSize:".76rem",fontWeight:600,color:"rgba(255,255,255,.6)",marginTop:".15rem"}}>Aus kein Plan wird <span style={{color:LIME}}>mein Plan.</span></span></span>
        </div>
        <div style={{fontSize:".78rem",color:"rgba(255,255,255,.6)"}}>© {new Date().getFullYear()} FitForFuture · Bürstadt · Unterstützt durch Bürgerstiftung Bürstadt · <button onClick={()=>onPage("admin")} style={{background:"none",border:"none",padding:0,font:"inherit",color:"inherit",textDecoration:"underline",cursor:"pointer"}}>Team-Login</button></div>
      </div>
    </div>
  );
}

function SuccessScreen({ data, onBack }) {
  return (
    <div className="page">
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"4rem 2rem",minHeight:"60vh"}}>
        <div style={{fontSize:"4rem",marginBottom:"1.5rem"}}>🎉</div>
        <h2 style={{fontFamily:"'Inter',sans-serif",fontSize:"2.2rem",color:G,marginBottom:".8rem"}}>Anmeldung eingegangen!</h2>
        <p style={{color:MUTED,fontSize:".95rem",lineHeight:1.65,maxWidth:"44ch",marginBottom:"2rem"}}>Hey {data.vorname}, deine Anmeldung ist bei uns eingegangen. Wir melden uns bald!</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:".5rem",justifyContent:"center",marginBottom:"2rem"}}>
          {data.companies.map(c=><span key={c} style={{background:G,color:LIME,padding:".3rem .8rem",borderRadius:"2rem",fontSize:".78rem",fontWeight:600}}>{c}</span>)}
        </div>
        <p style={{fontSize:".82rem",color:MUTED,marginBottom:"1.5rem"}}>Klasse {data.klasse} · {data.schulart}</p>
        <button className="btn-primary" onClick={onBack}>← Zurück zur Startseite</button>
      </div>
    </div>
  );
}

function AdminPage({ registrations }) {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [dbRegs, setDbRegs] = useState([]);
  const [statuses, setStatuses] = useState({});

  // Anmeldung läuft über persönliche Konten in Supabase Auth, kein Passwort im Code
  useEffect(() => {
    supabase.auth.getSession().then(({data})=>setAuthed(!!data?.session));
    const { data } = supabase.auth.onAuthStateChange((_e, session)=>setAuthed(!!session));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!authed) { setDbRegs([]); return; }
    supabase.from("anmeldungen").select("*").order("id",{ascending:false}).then(({data})=>{
      if (data) setDbRegs(data);
    });
  }, [authed]);

  const login = async () => {
    if (!email.trim() || !pw) { setLoginErr("Bitte E-Mail und Passwort eingeben."); return; }
    setBusy(true); setLoginErr("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password: pw });
    setBusy(false); setPw("");
    if (error) setLoginErr("E-Mail oder Passwort stimmt nicht.");
  };

  if (!authed) return (
    <div className="page" style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{maxWidth:380,width:"100%",padding:"2rem",textAlign:"center"}}>
        <div style={{fontSize:"3rem",marginBottom:"1.2rem"}}>🔒</div>
        <h2 style={{fontFamily:"'Inter',sans-serif",fontSize:"1.8rem",color:G,marginBottom:".5rem"}}>Admin-Bereich</h2>
        <p style={{fontSize:".88rem",color:MUTED,marginBottom:"1.5rem"}}>Nur für FitForFuture-Team.</p>
        {[["email","E-Mail",email,setEmail,"username"],["password","Passwort",pw,setPw,"current-password"]].map(([type,ph,val,set,ac])=>(
          <input key={type} type={type} placeholder={ph} aria-label={ph} autoComplete={ac} value={val}
            onChange={e=>{set(e.target.value);setLoginErr("");}} onKeyDown={e=>e.key==="Enter"&&login()}
            style={{width:"100%",padding:".7rem 1rem",border:"1.5px solid rgba(26,58,42,.2)",borderRadius:".7rem",fontFamily:"'Inter',sans-serif",fontSize:"1rem",color:G,background:"#fff",marginBottom:".8rem"}}/>
        ))}
        {loginErr && <div role="alert" style={{fontSize:".8rem",color:"#c0392b",marginBottom:".8rem"}}>{loginErr}</div>}
        <button onClick={login} disabled={busy} style={{width:"100%",padding:".75rem",background:G,color:LIME,border:"none",borderRadius:".7rem",fontFamily:"'Inter',sans-serif",fontSize:".92rem",fontWeight:700,cursor:"pointer"}}>{busy?"Einen Moment …":"Einloggen"}</button>
      </div>
    </div>
  );

  const allRegs = dbRegs.length > 0 ? dbRegs : registrations;
  const filtered = allRegs.filter(r => {
    const q = search.toLowerCase();
    return !q || `${r.vorname} ${r.nachname} ${r.handy||""} ${r.companies||""}`.toLowerCase().includes(q);
  });

  return (
    <div className="page" style={{padding:"1.5rem 5vw 4rem"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"2rem",flexWrap:"wrap",gap:"1rem"}}>
        <div style={{fontFamily:"'Inter',sans-serif",fontSize:"1.8rem",color:G}}>Dashboard</div>
        <button onClick={()=>supabase.auth.signOut()} style={{background:"transparent",border:"1px solid rgba(26,58,42,.2)",color:MUTED,padding:".4rem .9rem",borderRadius:".5rem",fontSize:".8rem",cursor:"pointer"}}>Ausloggen</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1rem",marginBottom:"2rem"}}>
        <div style={{background:G,borderRadius:"1rem",padding:"1.4rem"}}><div style={{fontSize:"2.4rem",color:LIME}}>{allRegs.length}</div><div style={{fontSize:".75rem",color:"rgba(255,255,255,.55)"}}>Anmeldungen</div></div>
        <div style={{background:"#fff",borderRadius:"1rem",padding:"1.4rem",border:"1px solid rgba(26,58,42,.07)"}}><div style={{fontSize:"2.4rem",color:G}}>{[...new Set(allRegs.map(r=>r.klasse))].length}</div><div style={{fontSize:".75rem",color:MUTED}}>Klassen</div></div>
        <div style={{background:"#fff",borderRadius:"1rem",padding:"1.4rem",border:"1px solid rgba(26,58,42,.07)"}}><div style={{fontSize:"2.4rem",color:G}}>{allRegs.reduce((s,r)=>s+(r.companies||"").split(", ").filter(Boolean).length,0)}</div><div style={{fontSize:".75rem",color:MUTED}}>Workshop-Wuensche</div></div>
      </div>
      <input placeholder="🔍 Suchen…" value={search} onChange={e=>setSearch(e.target.value)}
        style={{padding:".5rem .9rem",border:"1.5px solid rgba(26,58,42,.15)",borderRadius:".6rem",fontFamily:"'Inter',sans-serif",fontSize:".85rem",color:G,background:"#fff",outline:"none",marginBottom:"1.2rem",minWidth:"200px"}}/>
      <div style={{background:"#fff",borderRadius:"1.2rem",border:"1px solid rgba(26,58,42,.07)",overflow:"hidden"}}>
        {filtered.length===0?(
          <div style={{padding:"4rem",textAlign:"center",color:MUTED}}>Keine Anmeldungen sichtbar. Entweder gibt es noch keine, oder dein Konto ist noch nicht freigeschaltet.</div>
        ):(
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead><tr style={{background:G}}>
              {["Name","Klasse","Kontakt","Unternehmen","Status"].map(h=><th key={h} style={{padding:".7rem 1rem",textAlign:"left",fontSize:".75rem",fontWeight:700,letterSpacing:".06em",textTransform:"uppercase",color:LIME}}>{h}</th>)}
            </tr></thead>
            <tbody>
              {filtered.map((r,i)=>(
                <tr key={r.id||i} style={{borderBottom:"1px solid rgba(26,58,42,.06)"}}>
                  <td style={{padding:".75rem 1rem",fontSize:".85rem",color:G}}><strong>{r.vorname} {r.nachname}</strong><div style={{fontSize:".78rem",color:MUTED}}>{r.schulart}</div></td>
                  <td style={{padding:".75rem 1rem",fontSize:".85rem",color:G}}>{r.klasse}{r.lehrer&&<div style={{fontSize:".78rem",color:MUTED}}>Lk: {r.lehrer}</div>}</td>
                  <td style={{padding:".75rem 1rem",fontSize:".85rem",color:G}}>{r.handy||"–"}</td>
                  <td style={{padding:".75rem 1rem"}}><div style={{display:"flex",flexWrap:"wrap",gap:".3rem"}}>{(r.companies||"").split(", ").filter(Boolean).map(c=><span key={c} style={{background:"rgba(26,58,42,.08)",borderRadius:".4rem",padding:".15rem .5rem",fontSize:".72rem",fontWeight:600,color:G}}>{c}</span>)}</div></td>
                  <td style={{padding:".75rem 1rem"}}>
                    <select style={{border:"none",background:"transparent",fontSize:".78rem",cursor:"pointer",fontFamily:"'Inter',sans-serif"}}
                      value={statuses[r.id||i]||r.status||"neu"} onChange={e=>setStatuses({...statuses,[r.id||i]:e.target.value})}>
                      <option value="neu">🟢 Neu</option>
                      <option value="erledigt">✅ Erledigt</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function Nav({ setPage }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const go = (p) => {
    setMenuOpen(false);
    if (p === "kontakt") { setPage("home"); setTimeout(()=>document.getElementById("sec-kontakt")?.scrollIntoView({behavior:"smooth"}),100); }
    else setPage(p);
  };
  const links = [["Workshops","workshops"],["Beyond School","beyond"],["Mentoring","mentoring"],["Kooperationen","kooperation"],["Kontakt","kontakt"]];
  return (
    <>
      <nav className="nav">
        <div className="nav-logo" onClick={()=>{setPage("home");setMenuOpen(false);}}>
          <img src="/logo-f3.svg" alt="Logo" />
          <span className="nav-logo-text">FitForFuture</span>
        </div>
        <div className="nav-links">
          {links.map(([l,p])=><button key={p} className="nav-link" onClick={()=>go(p)}>{l}</button>)}
        </div>
        <div style={{display:"flex",gap:".5rem",alignItems:"center"}}>
          <button className="nav-cta" onClick={()=>{setPage("anmeldung");setMenuOpen(false);}}>Jetzt anmelden</button>
          <button onClick={()=>setMenuOpen(!menuOpen)} style={{display:"flex",flexDirection:"column",justifyContent:"center",gap:"5px",cursor:"pointer",border:"1.5px solid #1a3a2a",background:"#fff",padding:".5rem .6rem",borderRadius:".5rem",zIndex:200,position:"relative"}}>
            <span style={{display:"block",width:"20px",height:"2px",background:"#1a3a2a",borderRadius:"2px"}}/>
            <span style={{display:"block",width:"20px",height:"2px",background:"#1a3a2a",borderRadius:"2px"}}/>
            <span style={{display:"block",width:"20px",height:"2px",background:"#1a3a2a",borderRadius:"2px"}}/>
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div style={{position:"fixed",top:"4.5rem",left:0,right:0,background:"rgba(255,255,255,.98)",backdropFilter:"blur(12px)",padding:"1rem 5vw 1.5rem",borderBottom:"1px solid rgba(26,58,42,.1)",zIndex:99,display:"flex",flexDirection:"column",gap:".3rem"}}>
          {links.map(([l,p])=>(
            <button key={p} onClick={()=>go(p)} style={{fontSize:".95rem",fontWeight:600,color:"#1a3a2a",padding:".8rem 0",borderBottom:"1px solid rgba(26,58,42,.06)",cursor:"pointer",border:"none",background:"none",textAlign:"left",width:"100%"}}>{l}</button>
          ))}
          <button onClick={()=>{setPage("anmeldung");setMenuOpen(false);}} style={{fontSize:".95rem",fontWeight:700,color:"#0b8a4a",padding:".8rem 0",background:"none",border:"none",textAlign:"left",cursor:"pointer"}}>→ Jetzt anmelden</button>
          <button onClick={()=>{setPage("admin");setMenuOpen(false);}} style={{fontSize:".82rem",color:"#6e6e73",padding:".5rem 0",background:"none",border:"none",textAlign:"left",cursor:"pointer"}}>Admin</button>
        </div>
      )}
    </>
  );
}

export default function App() {
  // Direktlink fitforfuture.art/anmeldung (z.B. aus dem QR-Code) öffnet sofort das Formular
  const [page, setPage] = useState(() => {
    const p = window.location.pathname.replace(/\/+$/, "").toLowerCase();
    return p === "/anmeldung" || window.location.hash === "#anmeldung" ? "anmeldung" : "home";
  });
  useEffect(()=>{
    const onAnm = window.location.pathname.replace(/\/+$/, "").toLowerCase() === "/anmeldung";
    if (page === "anmeldung" && !onAnm) window.history.replaceState(null, "", "/anmeldung");
    else if (page !== "anmeldung" && onAnm) window.history.replaceState(null, "", "/");
  },[page]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(()=>{
    const onScroll = () => setShowSticky(window.scrollY > 900);
    onScroll(); window.addEventListener("scroll", onScroll, {passive:true});
    return () => window.removeEventListener("scroll", onScroll);
  },[]);
  const handleSuccess = (data) => { setRegistrations(prev=>[data,...prev]); setSuccessData(data); setPage("success"); };
  useEffect(()=>{ window.scrollTo(0,0); },[page]);
  return (
    <>
      <style>{css}</style>
      <nav className="nav">
        <div className="nav-logo" onClick={()=>setPage("home")}>
          <img src="/logo-f3.svg" alt="FitForFuture Logo" />
          <span className="nav-logo-text">FitForFuture</span>
        </div>
        <div className="nav-links">
          <button className="nav-link" onClick={()=>setPage("home")}>Start</button>
          <button className="nav-link" onClick={()=>setPage("workshops")}>Workshops</button>
          <button className="nav-link" onClick={()=>setPage("beyond")}>Beyond School</button>
          <button className="nav-link" onClick={()=>setPage("mentoring")}>Mentoring</button>
          <button className="nav-link" onClick={()=>setPage("kooperation")}>Kooperationen</button>
          <button className="nav-link" onClick={()=>{setPage("home");setTimeout(()=>document.getElementById("sec-kontakt")?.scrollIntoView({behavior:"smooth"}),100);}}>Kontakt</button>
        </div>
        <div style={{display:"flex",gap:".5rem",alignItems:"center"}}>
          <button className="nav-cta" onClick={()=>setPage("anmeldung")}>Jetzt anmelden</button>
          <button className="hamburger" onClick={()=>setMenuOpen(function(m){return !m;})}>
            <span style={{transform:menuOpen?"rotate(45deg) translate(5px,5px)":"none"}}></span>
            <span style={{opacity:menuOpen?0:1}}></span>
            <span style={{transform:menuOpen?"rotate(-45deg) translate(5px,-5px)":"none"}}></span>
          </button>
        </div>
      </nav>
      <div className={"mob-menu"+(menuOpen?" open":"")}>
        <button className="mob-link" onClick={function(){setPage("home");setMenuOpen(false);}}>Start</button>
        <button className="mob-link" onClick={function(){setPage("workshops");setMenuOpen(false);}}>Workshops</button>
        <button className="mob-link" onClick={function(){setPage("beyond");setMenuOpen(false);}}>Beyond School</button>
        <button className="mob-link" onClick={function(){setPage("mentoring");setMenuOpen(false);}}>Mentoring</button>
        <button className="mob-link" onClick={function(){setPage("kooperation");setMenuOpen(false);}}>Kooperationen</button>
        <button className="mob-link" onClick={function(){setPage("home");setMenuOpen(false);setTimeout(function(){var el=document.getElementById("sec-kontakt");if(el)el.scrollIntoView({behavior:"smooth"});},150);}}>Kontakt</button>
        <button className="mob-cta" onClick={function(){setPage("anmeldung");setMenuOpen(false);}}>Jetzt anmelden</button>
      </div>
      <div className={"page"+(page==="home"?" has-sticky":"")}>
        {page!=="anmeldung" && page!=="success" && page!=="admin" && <NewsBanner onAnmeldung={()=>setPage("anmeldung")} />}
        {page==="home" && <HomePage onAnmeldung={()=>setPage("anmeldung")} onPage={setPage} />}
        {page==="anmeldung" && <Anmeldung onSuccess={handleSuccess} />}
        {page==="success" && successData && <SuccessScreen data={successData} onBack={()=>setPage("home")} />}
        {page==="admin" && <AdminPage registrations={registrations} />}
        {page==="workshops" && <WorkshopPage onBack={()=>setPage("home")} onAnmeldung={()=>setPage("anmeldung")} />}
        {page==="beyond" && <BeyondSchoolPage onBack={()=>setPage("home")} />}
        {page==="mentoring" && <MentoringPage onBack={()=>setPage("home")} />}
        {page==="kooperation" && <KooperationPage onBack={()=>setPage("home")} />}
      </div>
      {page==="home" && showSticky && <button className="sticky-cta" onClick={()=>setPage("anmeldung")}>Jetzt anmelden →</button>}
    </>
  );
}
