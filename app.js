<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ProStyle — Workplace Styling Lesson</title>
<style>
  :root {
    --bg: #f8f6f1;
    --surface: #ffffff;
    --surface-soft: #f2efe8;
    --ink: #1e2421;
    --muted: #5c6661;
    --border: #e0dbd0;
    --accent: #2c4a3e;
    --accent-soft: #e6ede9;
    --warm: #c88a55;
    --radius: 16px;
    --shadow: 0 10px 30px rgba(30, 36, 33, 0.06);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background: var(--bg);
    color: var(--ink);
    line-height: 1.5;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* Header & Progress */
  .topbar {
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    padding: 16px 24px;
    position: sticky;
    top: 0;
    z-index: 20;
  }

  .topbar-inner {
    max-width: 1120px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    flex-wrap: wrap;
  }

  .brand {
    font-weight: 700;
    font-size: 1.15rem;
    letter-spacing: -0.02em;
    color: var(--accent);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .brand-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--warm);
  }

  .progress-wrap {
    flex: 1;
    max-width: 420px;
    min-width: 220px;
  }

  .progress-meta {
    display: flex;
    justify-content: space-between;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: var(--muted);
    margin-bottom: 6px;
  }

  .progress-bar {
    height: 6px;
    background: var(--surface-soft);
    border-radius: 999px;
    overflow: hidden;
  }

  #progress-fill {
    height: 100%;
    background: var(--accent);
    width: 14.28%;
    transition: width 0.35s ease;
    border-radius: 999px;
  }

  .crumb {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--accent);
    background: var(--accent-soft);
    padding: 6px 12px;
    border-radius: 999px;
  }

  /* Main Layout */
  .shell {
    max-width: 1120px;
    width: 100%;
    margin: 0 auto;
    padding: 28px 24px 64px;
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: 32px;
    flex: 1;
  }

  @media (max-width: 860px) {
    .shell {
      grid-template-columns: 1fr;
      gap: 20px;
    }
  }

  /* Step Navigation Sidebar */
  #step-nav {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  @media (max-width: 860px) {
    #step-nav {
      flex-direction: row;
      overflow-x: auto;
      padding-bottom: 6px;
    }
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    background: transparent;
    border: 1px solid transparent;
    padding: 10px 12px;
    border-radius: 12px;
    font-size: 0.88rem;
    font-weight: 500;
    color: var(--muted);
    cursor: pointer;
    text-align: left;
    transition: all 0.2s ease;
    white-space: nowrap;
  }

  .nav-item:hover {
    background: var(--surface-soft);
    color: var(--ink);
  }

  .nav-item.active {
    background: var(--surface);
    border-color: var(--border);
    color: var(--ink);
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
  }

  .nav-item.done {
    color: var(--accent);
  }

  .nav-num {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
    font-weight: 700;
    background: var(--surface-soft);
    color: var(--muted);
    flex-shrink: 0;
  }

  .nav-item.active .nav-num {
    background: var(--accent);
    color: #fff;
  }

  .nav-item.done .nav-num {
    background: var(--accent-soft);
    color: var(--accent);
  }

  /* Screen Content */
  #screen {
    min-width: 0;
  }

  .eyebrow {
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--warm);
    margin-bottom: 8px;
  }

  .title {
    font-size: clamp(1.75rem, 3vw, 2.4rem);
    line-height: 1.18;
    letter-spacing: -0.025em;
    font-weight: 700;
    margin-bottom: 12px;
  }

  .lede {
    font-size: 1.02rem;
    color: var(--muted);
    max-width: 600px;
  }

  .section-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 24px;
    flex-wrap: wrap;
  }

  .scenario-tag {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--accent);
  }

  /* Intro Screen */
  .intro {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 40px;
    box-shadow: var(--shadow);
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 32px;
    align-items: center;
  }

  @media (max-width: 720px) {
    .intro {
      grid-template-columns: 1fr;
      padding: 28px;
    }
  }

  .btn-row {
    margin-top: 24px;
    display: flex;
    gap: 12px;
  }

  .micro-note {
    margin-top: 14px;
    font-size: 0.82rem;
    color: var(--muted);
  }

  .intro-art {
    background: var(--surface-soft);
    border-radius: 20px;
    padding: 28px 20px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    min-height: 290px;
  }

  .art-sun {
    position: absolute;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: #ebe2d0;
    top: 24px;
  }

  .mannequin {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .mannequin .head {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #d8c7b4;
  }

  .mannequin .neck {
    width: 10px;
    height: 8px;
    background: #cbb69e;
  }

  .mannequin .shirt {
    width: 54px;
    height: 62px;
    background: #ffffff;
    border-radius: 10px 10px 4px 4px;
    position: relative;
    z-index: 1;
  }

  .mannequin .jacket {
    width: 66px;
    height: 66px;
    background: var(--accent);
    border-radius: 14px 14px 6px 6px;
    position: absolute;
    top: 34px;
    z-index: 2;
    clip-path: polygon(0 0, 36% 0, 50% 45%, 64% 0, 100% 0, 100% 100%, 0 100%);
  }

  .mannequin .pants {
    display: flex;
    gap: 6px;
    margin-top: 2px;
  }

  .mannequin .pants span {
    width: 22px;
    height: 76px;
    background: #2f3834;
    border-radius: 4px;
  }

  .mannequin .shoe {
    width: 56px;
    height: 10px;
    background: #6b4c35;
    border-radius: 6px;
    margin-top: 3px;
  }

  .art-rail {
    margin-top: 18px;
    display: flex;
    gap: 16px;
    color: var(--warm);
    font-size: 0.9rem;
    z-index: 2;
  }

  .art-caption {
    margin-top: 8px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--muted);
    z-index: 2;
  }

  /* Category / Style Cards */
  .category-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px;
  }

  .category-card {
    background: var(--surface);
    border: 2px solid var(--border);
    border-radius: var(--radius);
    padding: 22px;
    text-align: left;
    cursor: pointer;
    position: relative;
    transition: all 0.2s ease;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .category-card:hover {
    border-color: #b7c4bd;
    transform: translateY(-2px);
  }

  .category-card.selected {
    border-color: var(--accent);
    background: var(--accent-soft);
  }

  .card-check {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--accent);
    color: #fff;
    font-size: 0.75rem;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s ease;
  }

  .category-card.selected .card-check {
    opacity: 1;
  }

  .category-icon {
    font-size: 1.4rem;
    color: var(--accent);
  }

  .category-card h3 {
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--ink);
  }

  .category-card p {
    font-size: 0.88rem;
    color: var(--muted);
  }

  /* Builder Layout & Preview */
  .builder-layout {
    display: grid;
    grid-template-columns: 1fr 290px;
    gap: 24px;
    align-items: start;
  }

  @media (max-width: 960px) {
    .builder-layout {
      grid-template-columns: 1fr;
    }
  }

  .builder-panel {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .choice-group {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 18px;
  }

  .group-label {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    font-size: 0.78rem;
    letter-spacing: 0.06em;
  }

  .group-label b {
    color: var(--ink);
  }

  .group-label span {
    color: var(--muted);
  }

  .choice-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }

  @media (max-width: 600px) {
    .choice-row {
      grid-template-columns: 1fr;
    }
  }

  .choice {
    background: var(--bg);
    border: 2px solid transparent;
    border-radius: 12px;
    padding: 14px 12px;
    text-align: left;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 4px;
    transition: all 0.18s ease;
  }

  .choice:hover {
    background: var(--surface-soft);
  }

  .choice.selected {
    background: var(--accent-soft);
    border-color: var(--accent);
  }

  .choice-emoji {
    font-size: 1.1rem;
    color: var(--accent);
    margin-bottom: 2px;
  }

  .choice-name {
    font-weight: 700;
    font-size: 0.9rem;
    color: var(--ink);
  }

  .choice-desc {
    font-size: 0.78rem;
    color: var(--muted);
    line-height: 1.35;
  }

  /* Live Preview Card */
  .preview-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px;
    box-shadow: var(--shadow);
    position: sticky;
    top: 88px;
  }

  .preview-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--muted);
    margin-bottom: 14px;
  }

  .live-badge {
    background: #e9f3ee;
    color: var(--accent);
    padding: 3px 8px;
    border-radius: 999px;
  }

  .look-figure {
    background: var(--surface-soft);
    border-radius: 14px;
    padding: 22px 16px;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 14px;
    min-height: 210px;
  }

  .mini-figure {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .mini-head {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #d8c7b4;
  }

  .mini-neck {
    width: 8px;
    height: 6px;
    background: #cbb69e;
  }

  .mini-top {
    width: 54px;
    height: 56px;
    border-radius: 10px 10px 4px 4px;
    position: relative;
    border: 1px solid rgba(0, 0, 0, 0.08);
    overflow: hidden;
    transition: background 0.25s ease;
  }

  .mini-layer {
    position: absolute;
    inset: 0;
    clip-path: polygon(0 0, 34% 0, 50% 48%, 66% 0, 100% 0, 100% 100%, 0 100%);
    transition: background 0.25s ease;
  }

  .mini-bottom {
    display: flex;
    gap: 5px;
    margin-top: 2px;
  }

  .mini-bottom span {
    width: 21px;
    height: 64px;
    border-radius: 4px;
    transition: background 0.25s ease;
  }

  .mini-shoes {
    display: flex;
    gap: 8px;
    margin-top: 3px;
  }

  .mini-shoes span {
    width: 20px;
    height: 8px;
    border-radius: 4px;
    background: #3a322d;
  }

  .mini-bag {
    width: 24px;
    height: 26px;
    background: var(--warm);
    border-radius: 4px 4px 6px 6px;
    position: relative;
    margin-bottom: 12px;
  }

  .mini-bag::before {
    content: "";
    position: absolute;
    top: -7px;
    left: 5px;
    width: 14px;
    height: 7px;
    border: 2px solid var(--warm);
    border-bottom: none;
    border-radius: 8px 8px 0 0;
  }

  .look-caption {
    margin-top: 14px;
    font-size: 0.84rem;
    color: var(--muted);
    line-height: 1.45;
  }

  .look-caption b {
    display: block;
    color: var(--ink);
    margin-bottom: 2px;
  }

  .style-tip {
    margin-top: 14px;
    padding-top: 14px;
    border-top: 1px solid var(--border);
    font-size: 0.82rem;
    color: var(--muted);
  }

  .style-tip b {
    color: var(--accent);
  }

  /* Review Step */
  .review-grid {
    display: grid;
    grid-template-columns: 1fr 290px;
    gap: 24px;
    align-items: start;
  }

  @media (max-width: 960px) {
    .review-grid {
      grid-template-columns: 1fr;
    }
  }

  .review-list {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
  }

  .review-row {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
  }

  .review-row:last-child {
    border-bottom: none;
  }

  .review-icon {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: var(--surface-soft);
    color: var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    flex-shrink: 0;
  }

  .review-row > div:nth-child(2) {
    flex: 1;
  }

  .review-row label {
    display: block;
    font-size: 0.76rem;
    color: var(--muted);
  }

  .review-row b {
    font-size: 0.95rem;
    color: var(--ink);
  }

  .edit-btn {
    background: transparent;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 6px 12px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--accent);
    cursor: pointer;
  }

  .edit-btn:hover {
    background: var(--accent-soft);
  }

  /* Results Step */
  .score-head {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 28px;
    display: flex;
    align-items: center;
    gap: 28px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }

  .score-ring {
    width: 112px;
    height: 112px;
    border-radius: 50%;
    background: conic-gradient(var(--accent) var(--score-deg, 0deg), var(--surface-soft) 0deg);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .score-ring > div {
    width: 88px;
    height: 88px;
    border-radius: 50%;
    background: var(--surface);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .score-ring strong {
    font-size: 1.75rem;
    line-height: 1;
    color: var(--accent);
  }

  .score-ring span {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--muted);
    margin-top: 4px;
  }

  .score-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 16px;
    margin-bottom: 20px;
  }

  .score-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px;
  }

  .score-card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }

  .score-card-top h3 {
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--muted);
  }

  .score-mark {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--accent-soft);
    color: var(--accent);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    font-weight: 700;
  }

  .score-card strong {
    display: block;
    font-size: 1.05rem;
    margin-bottom: 6px;
  }

  .score-card p {
    font-size: 0.88rem;
    color: var(--muted);
  }

  .feedback-box {
    background: var(--accent-soft);
    border: 1px solid #c7dad0;
    border-radius: var(--radius);
    padding: 20px;
    display: flex;
    gap: 14px;
    align-items: flex-start;
    margin-bottom: 24px;
  }

  .feedback-icon {
    color: var(--accent);
    font-size: 1.2rem;
    line-height: 1.2;
  }

  .feedback-box b {
    display: block;
    color: var(--accent);
    margin-bottom: 4px;
  }

  .feedback-box p {
    font-size: 0.9rem;
    color: var(--ink);
  }

  /* Buttons & Actions */
  .bottom-actions, .score-actions {
    margin-top: 28px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .score-actions {
    justify-content: flex-start;
  }

  .btn {
    border: none;
    border-radius: 12px;
    padding: 13px 22px;
    font-size: 0.94rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: all 0.2s ease;
  }

  .btn-primary {
    background: var(--accent);
    color: #ffffff;
  }

  .btn-primary:hover {
    background: #21382f;
    transform: translateY(-1px);
  }

  .btn-quiet {
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--ink);
  }

  .btn-quiet:hover {
    background: var(--surface-soft);
  }

  .text-btn {
    background: transparent;
    border: none;
    color: var(--muted);
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    padding: 8px 4px;
  }

  .text-btn:hover {
    color: var(--ink);
  }

  /* Toast */
  #toast {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%) translateY(16px);
    background: var(--ink);
    color: #fff;
    padding: 10px 18px;
    border-radius: 999px;
    font-size: 0.85rem;
    opacity: 0;
    pointer-events: none;
    transition: all 0.25s ease;
    z-index: 50;
  }

  #toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
</style>
</head>
<body>

<header class="topbar">
  <div class="topbar-inner">
    <div class="brand"><span class="brand-dot"></span>ProStyle</div>
    <div class="progress-wrap">
      <div class="progress-meta">
        <span id="step-kicker">STEP 01 OF 07</span>
        <span id="progress-label">Your starting point</span>
      </div>
      <div class="progress-bar"><div id="progress-fill"></div></div>
    </div>
    <div class="crumb" id="crumb-step">THE BRIEF</div>
  </div>
</header>

<div class="shell">
  <nav id="step-nav" aria-label="Lesson steps"></nav>
  <main id="screen"></main>
</div>

<div id="toast" role="status" aria-live="polite"></div>

<script>
const steps=['The brief','Choose a style','Choose a setting','Build your outfit','Make it your own','Review your look','Your results'];
const state={step:0,style:'Gender-neutral styling',category:'Everyday office',top:'White blouse',bottom:'Tailored trousers',layer:'Structured blazer',palette:'Classic neutrals',shoes:'Loafers',accessories:'Simple jewelry',bag:'Structured tote'};
const choices={
 category:[['Interview','◉','A first impression that feels polished and confident.'],['Networking event','◌','Professional, approachable, and comfortable to move in.'],['Everyday office','⌂','A dependable look for a typical workday.']],
 top:[['White blouse','A crisp, versatile foundation'],['Knit top','Soft structure for a relaxed office'],['Button-down','A classic with a clean collar']],
 bottom:[['Tailored trousers','A polished, reliable choice'],['Midi skirt','Refined and easy to style'],['Dark denim','Only when the setting allows']],
 layer:[['Structured blazer','Adds shape and formality'],['Cardigan','A softer layer for relaxed settings'],['No layer','Keep it simple and light']],
 palette:[['Classic neutrals','Navy · cream · camel'],['Soft contrast','Sage · ivory · taupe'],['A little color','Burgundy · navy · white']],
 shoes:[['Loafers','Polished & walkable'],['Low heels','A little extra formality'],['Clean flats','Comfort-first classic']],
 accessories:[['Simple jewelry','A subtle finishing touch'],['Watch','Understated and useful'],['Keep it minimal','Let the outfit lead']],
 bag:[['Structured tote','Room for your workday'],['Compact satchel','A neat, hands-free option'],['No bag','Travel light']]
};
const topIcons=['▤','◫','▤'], bottomIcons=['▥','▱','▤'], layerIcons=['▧','◩','○'];
const colorMap={'Classic neutrals':['#e6e2d9','#34443c','#303a35'],'Soft contrast':['#e9eadf','#788b78','#7c8174'],'A little color':['#f1e7dd','#31445a','#3c4148']};
const screen=document.querySelector('#screen');let toastTimer;
function nav(){document.querySelector('#step-nav').innerHTML=steps.map((s,i)=>`<button class="nav-item ${state.step===i?'active':''} ${state.step>i?'done':''}" data-step="${i}"><span class="nav-num">${state.step>i?'✓':String(i+1).padStart(2,'0')}</span><span>${s}</span></button>`).join('');document.querySelectorAll('.nav-item').forEach(b=>b.onclick=()=>{const dest=+b.dataset.step;if(dest<=state.step)go(dest);else toast('Finish the current step to continue.')});}
function progress(){document.querySelector('#step-kicker').textContent=`STEP ${String(state.step+1).padStart(2,'0')} OF 07`;document.querySelector('#progress-label').textContent=['Your starting point','Choose your styling direction','Choose your setting','Build the foundation','Add your personal touch','A closer look','Your style results'][state.step];document.querySelector('#progress-fill').style.width=`${(state.step+1)/7*100}%`;document.querySelector('#crumb-step').textContent=steps[state.step].toUpperCase();nav()}
function go(n){state.step=n;progress();render();window.scrollTo({top:0,behavior:'smooth'})}
function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200)}
function intro(){return `<div class="intro"><div class="intro-copy"><div class="eyebrow">A LITTLE MORE CONFIDENCE, EVERY DAY</div><h1 class="title">Dress for the<br>room you're walking into.</h1><p class="lede">Learn how to make thoughtful outfit choices for interviews, networking events, and the everyday workplace. No guesswork. Just practical guidance you can use.</p><div class="btn-row"><button class="btn btn-primary" onclick="go(1)">Start your first lesson <span aria-hidden="true">→</span></button></div><div class="micro-note">A quick, hands-on lesson · About 5 minutes</div></div><div class="intro-art"><div class="art-sun"></div><div class="mannequin"><div class="head"></div><div class="neck"></div><div class="jacket"></div><div class="shirt"></div><div class="pants"><span></span><span></span></div><div class="shoe"></div></div><div class="art-rail"><span>✳</span><span>◒</span><span>⌑</span></div><div class="art-caption">Learn it. Try it. Make it yours.</div></div></div>`}
function styleScreen(){const options=[['Masculine styling','◒'],['Feminine styling','◓'],['Gender-neutral styling','◉']];return `<div class="eyebrow">PERSONALIZE YOUR LESSON</div><div class="section-head"><div><h1 class="title">How would you like to explore the looks?</h1></div></div><div class="category-grid">${options.map(([name,icon])=>`<button class="category-card ${state.style===name?'selected':''}" onclick="pick('style','${name}')"><span class="card-check">✓</span><span class="category-icon">${icon}</span><h3>${name}</h3></button>`).join('')}</div><div class="bottom-actions"><button class="text-btn" onclick="go(0)">← Back</button><button class="btn btn-primary" onclick="go(2)">Choose a setting <span>→</span></button></div>`}
function categoryScreen(){return `<div class="eyebrow">FIRST, THE OCCASION</div><div class="section-head"><div><h1 class="title">Where are you headed?</h1><p class="lede">The right outfit starts with the setting. Choose one to see what the situation calls for.</p></div><span class="scenario-tag">A 3-step lesson</span></div><div class="category-grid">${choices.category.map(([name,icon,desc])=>`<button class="category-card ${state.category===name?'selected':''}" onclick="pick('category','${name}')"><span class="card-check">✓</span><span class="category-icon">${icon}</span><h3>${name}</h3><p>${desc}</p></button>`).join('')}</div><div class="bottom-actions"><button class="text-btn" onclick="go(1)">← Change styling</button><button class="btn btn-primary" onclick="go(3)">Choose clothing <span>→</span></button></div>`}
function scenarioText(){return state.category==='Interview'?'an interview at a growing company':state.category==='Networking event'?'an after-work networking event':'a typical day at your office'}
function group(label,key,list,ico,sub){return `<div class="choice-group"><div class="group-label"><b>${label}</b><span>${sub||'Choose one'}</span></div><div class="choice-row">${list.map(([name,desc],i)=>`<button class="choice ${state[key]===name?'selected':''}" onclick="pick('${key}','${name}')"><span class="choice-emoji">${ico[i%ico.length]}</span><span class="choice-name">${name}</span><span class="choice-desc">${desc}</span></button>`).join('')}</div></div>`}
function preview(){let cols=colorMap[state.palette]||colorMap['Classic neutrals'];return `<aside class="preview-card"><div class="preview-top"><span>YOUR OUTFIT</span><span class="live-badge">LIVE PREVIEW</span></div><div class="look-figure"><div class="mini-figure"><div class="mini-head"></div><div class="mini-neck"></div><div class="mini-top" style="background:${cols[0]}"><span class="mini-layer" style="background:${cols[1]};${state.layer==='No layer'?'display:none':''}"></span></div><div class="mini-bottom"><span style="background:${cols[2]}"></span><span style="background:${cols[2]}"></span></div><div class="mini-shoes"><span></span><span></span></div></div><div class="mini-bag" style="display:${state.bag==='No bag'?'none':'block'}"></div></div><div class="look-caption"><b>${state.category} · ${state.palette}</b>${state.top} · ${state.bottom}<br>${state.layer} · ${state.shoes}</div><div class="style-tip"><b>Style note</b><br>${tip()}</div></aside>`}
function tip(){if(state.category==='Interview')return 'For an interview, aim for one level more polished than the day-to-day dress code. A structured layer helps.';if(state.category==='Networking event')return 'Choose pieces you can move and mingle in comfortably. One polished detail makes the look feel intentional.';return 'For an everyday office, match your team’s norms. A clean, well-fitting foundation goes a long way.'}
function build(){return `<div class="eyebrow">STEP 1 OF 3 · THE FOUNDATION</div><div class="section-head"><div><h1 class="title">Build the outfit.</h1><p class="lede">Start with the main pieces. Think about fit, comfort, and how formal the setting feels.</p></div></div><div class="builder-layout"><div class="builder-panel">${group('TOP','top',choices.top,topIcons,'The first layer')}${group('BOTTOM','bottom',choices.bottom,bottomIcons,'Set the tone')}${group('OPTIONAL LAYER','layer',choices.layer,layerIcons,'Add structure if useful')}${group('SHOES','shoes',choices.shoes,['▱','⌁','◡'],'Comfort matters')}</div>${preview()}</div><div class="bottom-actions"><button class="text-btn" onclick="go(2)">← Change setting</button><button class="btn btn-primary" onclick="go(4)">Make it your own <span>→</span></button></div>`}
function personal(){return `<div class="eyebrow">STEP 2 OF 3 · YOUR PERSONAL TOUCH</div><div class="section-head"><div><h1 class="title">Make it feel like you.</h1><p class="lede">Choose a color direction, then add an accessory and a bag to complete your look.</p></div></div><div class="builder-layout"><div class="builder-panel">${group('COLOR DIRECTION','palette',choices.palette,['◐','◒','◉'],'Build a coordinated look')}${group('ACCESSORIES','accessories',choices.accessories,['✧','◷','○'],'One thoughtful detail')}${group('BAG','bag',choices.bag,['▰','▱','○'],'Optional')}</div>${preview()}</div><div class="bottom-actions"><button class="text-btn" onclick="go(3)">← Back to clothing</button><button class="btn btn-primary" onclick="go(5)">Review my look <span>→</span></button></div>`}
function review(){let rows=[['◎','Styling direction',state.style],['◎','Setting',state.category],['▤','Top',state.top],['▥','Bottom',state.bottom],['▧','Layer',state.layer],['◐','Color direction',state.palette],['⌁','Shoes & finishing touches',`${state.shoes} · ${state.accessories} · ${state.bag}`]];return `<div class="eyebrow">STEP 3 OF 3 · BEFORE YOUR FEEDBACK</div><div class="section-head"><div><h1 class="title">Take a look at your choices.</h1><p class="lede">A quick review before we walk through what’s working and what you could try next.</p></div></div><div class="review-grid"><div class="review-list">${rows.map(([ico,label,val],i)=>`<div class="review-row"><div class="review-icon">${ico}</div><div><label>${label}</label><b>${val}</b></div><button class="edit-btn" onclick="go(${i===0?1:i===1?2:i<=4?3:4})">Edit</button></div>`).join('')}</div><div>${preview()}</div></div><div class="bottom-actions"><button class="text-btn" onclick="go(4)">← Keep styling</button><button class="btn btn-primary" onclick="go(6)">See my feedback <span>→</span></button></div>`}
function calc() {
    const rubric = {
        'Interview': {
            top: {
                'White blouse': 20,
                'Knit top': 10,
                'Button-down': 20
            },
            bottom: {
                'Tailored trousers': 25,
                'Midi skirt': 25,
                'Dark denim': 5
            },
            layer: {
                'Structured blazer': 20,
                'Cardigan': 10,
                'No layer': 5
            },
            shoes: {
                'Loafers': 15,
                'Low heels': 15,
                'Clean flats': 15
            }
        },

        'Networking event': {
            top: {
                'White blouse': 20,
                'Knit top': 15,
                'Button-down': 20
            },
            bottom: {
                'Tailored trousers': 25,
                'Midi skirt': 25,
                'Dark denim': 15
            },
            layer: {
                'Structured blazer': 20,
                'Cardigan': 20,
                'No layer': 15
            },
            shoes: {
                'Loafers': 15,
                'Low heels': 15,
                'Clean flats': 15
            }
        },

        'Everyday office': {
            top: {
                'White blouse': 20,
                'Knit top': 20,
                'Button-down': 20
            },
            bottom: {
                'Tailored trousers': 25,
                'Midi skirt': 25,
                'Dark denim': 20
            },
            layer: {
                'Structured blazer': 20,
                'Cardigan': 20,
                'No layer': 20
            },
            shoes: {
                'Loafers': 15,
                'Low heels': 15,
                'Clean flats': 15
            }
        }
    };

    const criteria = rubric[state.category];

    if (!criteria) return 0;

    let score = 0;

    score += criteria.top[state.top] ?? 0;
    score += criteria.bottom[state.bottom] ?? 0;
    score += criteria.layer[state.layer] ?? 0;
    score += criteria.shoes[state.shoes] ?? 0;

    score += choices.palette.some(
        item => item[0] === state.palette
    ) ? 10 : 0;

    score += choices.accessories.some(
        item => item[0] === state.accessories
    ) ? 5 : 0;

    score += choices.bag.some(
        item => item[0] === state.bag
    ) ? 5 : 0;

    return score;
}
function results(){let score=calc(),formal=state.category==='Interview'?'A structured blazer and tailored trousers give this interview look a clear, professional shape.':state.category==='Networking event'?'Your outfit balances polish with comfort, which works well for an event where you’ll be moving and meeting people.':'You’ve built a versatile office look with a strong foundation and practical finishing touches.';let pieces=state.bottom==='Dark denim'?`Dark denim can work in a relaxed office, but check the team’s dress norms first.`:`Your ${state.bottom.toLowerCase()} gives the look an appropriately polished foundation.`;let coord=state.palette==='Classic neutrals'?'The neutral palette is easy to coordinate and keeps the outfit cohesive.':state.palette==='Soft contrast'?'The softer colors feel approachable while still looking intentional.':'The richer accent gives the look personality; keep the other pieces quiet to balance it.';return `<div class="eyebrow">LESSON COMPLETE · YOUR FEEDBACK</div><div class="score-head"><div class="score-ring" style="--score-deg:${score*3.6}deg"><div><strong>${score}</strong><span>OUT OF 100</span></div></div><div><h1 class="title">You’re building good instincts.</h1><p class="lede">Here’s how your outfit fits the setting, and one idea to keep practicing.</p></div></div><div class="score-grid"><article class="score-card"><div class="score-card-top"><h3>Dress code fit</h3><span class="score-mark">✓</span></div><strong>${state.category==='Interview'?'Strong':'On track'}</strong><p>${formal}</p></article><article class="score-card"><div class="score-card-top"><h3>Clothing choices</h3><span class="score-mark">${state.bottom==='Dark denim'?'↗':'✓'}</span></div><strong>${state.bottom==='Dark denim'?'Worth checking':'Well matched'}</strong><p>${pieces}</p></article><article class="score-card"><div class="score-card-top"><h3>Colors & finishing touches</h3><span class="score-mark">✓</span></div><strong>Coordinated</strong><p>${coord} ${state.accessories==='Keep it minimal'?'Keeping accessories minimal also lets the outfit speak.':'Your finishing touches complete the look without competing with it.'}</p></article></div><div class="feedback-box"><div class="feedback-icon">✦</div><div><b>Your next practice idea</b><p>${state.layer==='No layer'?'Try adding a structured layer and notice how it changes the formality of the same outfit.':state.shoes==='Clean flats'?'Try the same outfit with loafers or low heels and compare how the overall formality changes.':'Try this same outfit for a more casual setting. Which one piece would you swap first, and why?'}</p></div></div><div class="score-actions"><button class="btn btn-primary" onclick="restart()">Practice another setting <span>→</span></button><button class="btn btn-quiet" onclick="go(5)">Review my choices</button></div>`}
function restart(){state.step=2;state.style='Gender-neutral styling';state.category='Everyday office';state.top='White blouse';state.bottom='Tailored trousers';state.layer='Structured blazer';state.palette='Classic neutrals';state.shoes='Loafers';state.accessories='Simple jewelry';state.bag='Structured tote';progress();render()}
function pick(k,v){state[k]=v;render()}
function render(){screen.innerHTML=[intro,styleScreen,categoryScreen,build,personal,review,results][state.step]()}
progress();render();
</script>
</body>
</html>
