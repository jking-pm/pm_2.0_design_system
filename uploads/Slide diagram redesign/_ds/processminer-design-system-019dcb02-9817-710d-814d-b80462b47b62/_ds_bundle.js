/* @ds-bundle: {"format":3,"namespace":"ProcessMinerDesignSystem_019dcb","components":[],"sourceHashes":{"ui_kits/marketing-website/Footer.jsx":"4d949c58fec0","ui_kits/marketing-website/MktIcon.jsx":"4710723aaecb","ui_kits/marketing-website/Nav.jsx":"e5bf9b4e7dfb","ui_kits/marketing-website/Sections.jsx":"b78ba9663a27","ui_kits/processminer-app/Charts.jsx":"909e9034e335","ui_kits/processminer-app/Icon.jsx":"31b428ccb1db","ui_kits/processminer-app/Sidebar.jsx":"b7f85f08acd4","ui_kits/processminer-app/Views.jsx":"deea17fa405c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ProcessMinerDesignSystem_019dcb = window.ProcessMinerDesignSystem_019dcb || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/marketing-website/Footer.jsx
try { (() => {
/* global React */
const Icon = window.MktIcon;

// ---- Stats band ----
function Stats() {
  const stats = [['30%', 'Reduction in quality variability'], ['2-5%', 'Yield improvement on continuous lines'], ['<1min', 'From deviation to ranked root cause'], ['24/7', 'Closed-loop autonomous control']];
  return /*#__PURE__*/React.createElement("section", {
    className: "section stats"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap stats-in"
  }, stats.map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    className: "stat",
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    className: "n"
  }, n), /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, l)))));
}

// ---- Industries ----
function Industries() {
  const inds = [['layers', 'Pulp & Paper', 'Brightness, moisture, and basis-weight control across the wet end and dryer section.'], ['flask-conical', 'Chemicals', 'Reaction yield and purity optimization for continuous and semi-batch processes.'], ['utensils', 'Food & Beverage', 'Consistency, throughput, and spec compliance — without slowing the line.'], ['box', 'Plastics & Film', 'Gauge, melt, and extrusion stability for tighter tolerances and less scrap.']];
  return /*#__PURE__*/React.createElement("section", {
    className: "section light",
    id: "industries"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "Industries"), /*#__PURE__*/React.createElement("h2", null, "Built for the lines that never stop."), /*#__PURE__*/React.createElement("p", null, "ProcessMiner is purpose-built for continuous and batch manufacturing \u2014 wherever variability quietly erodes margin.")), /*#__PURE__*/React.createElement("div", {
    className: "ind-grid"
  }, inds.map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    className: "ind",
    key: t
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 26
  }), /*#__PURE__*/React.createElement("h4", null, t), /*#__PURE__*/React.createElement("p", null, d))))));
}

// ---- CTA band ----
function CtaBand({
  onDemo
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "section ctaband"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap ctaband-in"
  }, /*#__PURE__*/React.createElement("h2", null, "See it run on your line."), /*#__PURE__*/React.createElement("p", null, "Bring your process tags. We'll show you predicted quality, ranked root causes, and the margin you're leaving on the floor."), /*#__PURE__*/React.createElement("button", {
    className: "pm-btn pm-btn--primary",
    onClick: onDemo
  }, "Get a Demo")));
}

// ---- Footer ----
function Footer() {
  const cols = [['Platform', ['Real-Time Prediction', 'Root Cause Analysis', 'Automated Control', 'Tag Explorer']], ['Company', ['About', 'Careers', 'Newsroom', 'Contact']], ['Resources', ['Case Studies', 'Documentation', 'Blog', 'Support']]];
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    className: "footer-logo",
    src: window.__resources && window.__resources.logoWhite || '../../assets/logo-primary-white.png',
    alt: "ProcessMiner"
  }), /*#__PURE__*/React.createElement("p", {
    className: "footer-tag"
  }, "Manufacturing optimization at the speed of AI. Predict, diagnose, and automate quality control on continuous lines.")), cols.map(([h, links]) => /*#__PURE__*/React.createElement("div", {
    className: "footer-col",
    key: h
  }, /*#__PURE__*/React.createElement("h5", null, h), links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l
  }, l))))), /*#__PURE__*/React.createElement("div", {
    className: "footer-bot"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 ProcessMiner, Inc. All rights reserved."), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("a", null, "Privacy"), /*#__PURE__*/React.createElement("a", null, "Terms"), /*#__PURE__*/React.createElement("a", null, "Security")))));
}

// ---- Demo modal ----
function DemoModal({
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "modal-bg",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "modal",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("h3", null, "Get a Demo"), /*#__PURE__*/React.createElement("p", null, "See ProcessMiner run on a line like yours. We'll be in touch within one business day."), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Work email"), /*#__PURE__*/React.createElement("input", {
    placeholder: "you@plant.com"
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, "Company"), /*#__PURE__*/React.createElement("input", {
    placeholder: "Acme Manufacturing"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "pm-btn pm-btn--primary",
    style: {
      flex: 1
    },
    onClick: onClose
  }, "Request Demo"), /*#__PURE__*/React.createElement("button", {
    className: "pm-btn pm-btn--secondary-lt",
    onClick: onClose
  }, "Cancel"))));
}
window.Stats = Stats;
window.Industries = Industries;
window.CtaBand = CtaBand;
window.Footer = Footer;
window.DemoModal = DemoModal;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-website/MktIcon.jsx
try { (() => {
/* global React, lucide */
/* React-owned Lucide icon for the marketing website kit.
   Named MktIcon to avoid collision with the app kit's Icon component. */
function pmMktIconInner(name) {
  const key = String(name).split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  const node = window.lucide && lucide.icons && (lucide.icons[key] || lucide.icons[name]) || null;
  if (!node) return '';
  try {
    return lucide.createElement(node).innerHTML;
  } catch (e) {
    return '';
  }
}
function MktIcon({
  name,
  size = 18,
  color,
  strokeWidth = 2,
  style,
  className
}) {
  const inner = React.useMemo(() => pmMktIconInner(name), [name]);
  return /*#__PURE__*/React.createElement("svg", {
    className: className,
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color || 'currentColor',
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: 'block',
      flexShrink: 0,
      ...(style || {})
    },
    dangerouslySetInnerHTML: {
      __html: inner
    }
  });
}
window.MktIcon = MktIcon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-website/MktIcon.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-website/Nav.jsx
try { (() => {
/* global React */
const {
  useState
} = React;
const Icon = window.MktIcon;

// ---- Shared: brand SVG sparkline / prediction chart ----
function PredictionChart() {
  // simple static prediction chart matching brand dataviz conventions
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 360 180",
    className: "spark",
    role: "img",
    "aria-label": "Real-time prediction chart"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "64",
    width: "360",
    height: "44",
    fill: "rgba(0,183,79,0.08)"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "64",
    x2: "360",
    y2: "64",
    stroke: "#888780",
    strokeWidth: "1",
    strokeDasharray: "4 4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "108",
    x2: "360",
    y2: "108",
    stroke: "#888780",
    strokeWidth: "1",
    strokeDasharray: "4 4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "92",
    x2: "360",
    y2: "92",
    stroke: "#1A1A1A",
    strokeWidth: "1",
    opacity: "0.5"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "6,96 46,88 86,98 126,80 166,86 206,72 246,82 286,70 326,78 354,66",
    fill: "none",
    stroke: "#00B74F",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), [[46, 88, '#F5C832'], [126, 80, '#F5C832'], [206, 72, '#F5C832'], [286, 118, '#E56A54'], [354, 66, '#00B74F']].map((p, i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: p[0],
    cy: p[1],
    r: i === 4 ? 4.5 : 4,
    fill: p[2],
    stroke: "#121512",
    strokeWidth: "1.5"
  })));
}

// ---- Nav ----
function Nav({
  onDemo
}) {
  const links = ['Platform', 'Solutions', 'Industries', 'Resources', 'Company'];
  return /*#__PURE__*/React.createElement("nav", {
    className: "nav"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap nav-in"
  }, /*#__PURE__*/React.createElement("img", {
    className: "nav-logo",
    src: window.__resources && window.__resources.logoWhite || '../../assets/logo-primary-white.png',
    alt: "ProcessMiner"
  }), /*#__PURE__*/React.createElement("div", {
    className: "nav-links"
  }, links.map(l => /*#__PURE__*/React.createElement("span", {
    key: l,
    className: "nav-link"
  }, l, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 14,
    style: {
      opacity: .6
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "nav-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "nav-login"
  }, "Log in"), /*#__PURE__*/React.createElement("button", {
    className: "pm-btn pm-btn--primary",
    style: {
      padding: '10px 22px',
      fontSize: 14
    },
    onClick: onDemo
  }, "Get a Demo"))));
}

// ---- Hero ----
function Hero({
  onDemo
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap hero-in"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "AI for continuous manufacturing"), /*#__PURE__*/React.createElement("h1", null, "Manufacturing optimization at the ", /*#__PURE__*/React.createElement("em", null, "speed of AI.")), /*#__PURE__*/React.createElement("p", {
    className: "lead"
  }, "ProcessMiner predicts quality outcomes in real time, surfaces the root causes that move them, and closes the loop automatically \u2014 so you cut waste, lift throughput, and protect margin."), /*#__PURE__*/React.createElement("div", {
    className: "hero-cta"
  }, /*#__PURE__*/React.createElement("button", {
    className: "pm-btn pm-btn--primary",
    onClick: onDemo
  }, "Get a Demo"), /*#__PURE__*/React.createElement("button", {
    className: "pm-btn pm-btn--secondary-dk"
  }, "See the Platform"))), /*#__PURE__*/React.createElement("div", {
    className: "preview"
  }, /*#__PURE__*/React.createElement("div", {
    className: "preview-bar"
  }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("span", null, "Real-Time Prediction \u2014 Reel Brightness (ISO)")), /*#__PURE__*/React.createElement("div", {
    className: "preview-body"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pm-chip pm-chip--on"
  }, "On Target"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'rgba(255,255,255,.5)',
      alignSelf: 'center'
    }
  }, "Next prediction in 42s")), /*#__PURE__*/React.createElement(PredictionChart, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 14,
      fontSize: 11,
      color: 'rgba(255,255,255,.4)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "13:00"), /*#__PURE__*/React.createElement("span", null, "Target 34.0\u201338.0"), /*#__PURE__*/React.createElement("span", null, "14:00"))))));
}
window.PredictionChart = PredictionChart;
window.Nav = Nav;
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-website/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-website/Sections.jsx
try { (() => {
/* global React, lucide */
const Icon = window.MktIcon;

// ---- Trust strip ----
function Trust() {
  const names = ['NORTHGATE PAPER', 'ATLAS CHEMICALS', 'MERIDIAN F&B', 'POLYFORM', 'CASCADE MILLS'];
  return /*#__PURE__*/React.createElement("div", {
    className: "trust"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap trust-in"
  }, /*#__PURE__*/React.createElement("span", {
    className: "trust-lbl"
  }, "Trusted on the plant floor by"), names.map(n => /*#__PURE__*/React.createElement("span", {
    key: n,
    className: "trust-name"
  }, n))));
}

// ---- Features ----
function Features() {
  const feats = [{
    ic: 'activity',
    color: '#00B74F',
    bg: 'rgba(0,183,79,.10)',
    t: 'Real-Time Prediction',
    d: 'Forecast quality variables seconds to minutes ahead, so operators act before a reel goes off-spec — not after.'
  }, {
    ic: 'git-branch',
    color: '#005EB8',
    bg: 'rgba(0,94,184,.10)',
    t: 'Root Cause Analysis',
    d: 'Rank the process tags driving every deviation. Stop guessing which lever to pull during a grade change.'
  }, {
    ic: 'sliders-horizontal',
    color: '#00B2A9',
    bg: 'rgba(0,178,169,.12)',
    t: 'Automated Control',
    d: 'Close the loop. ProcessMiner writes optimized setpoints back to the line for hands-free quality control.'
  }, {
    ic: 'search',
    color: '#005EB8',
    bg: 'rgba(0,94,184,.10)',
    t: 'Tag Explorer',
    d: 'Browse thousands of sensor tags with live sparklines, trend overlays, and instant correlation views.'
  }, {
    ic: 'bell',
    color: '#E56A54',
    bg: 'rgba(229,106,84,.12)',
    t: 'Smart Alerts',
    d: 'Get notified the moment a prediction crosses a spec limit — routed to the right operator, not a noisy firehose.'
  }, {
    ic: 'trending-up',
    color: '#00B74F',
    bg: 'rgba(0,183,79,.10)',
    t: 'Margin Impact',
    d: 'Translate every percentage point of variability reduced into dollars of waste avoided and yield gained.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "section light",
    id: "platform"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "The Platform"), /*#__PURE__*/React.createElement("h2", null, "From raw sensor data to closed-loop quality control."), /*#__PURE__*/React.createElement("p", null, "One platform spanning prediction, diagnosis, and automated action \u2014 built for the realities of continuous manufacturing.")), /*#__PURE__*/React.createElement("div", {
    className: "feat-grid"
  }, feats.map(f => /*#__PURE__*/React.createElement("div", {
    className: "feat",
    key: f.t
  }, /*#__PURE__*/React.createElement("div", {
    className: "feat-ic",
    style: {
      background: f.bg
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: f.ic,
    size: 24,
    color: f.color
  })), /*#__PURE__*/React.createElement("h3", null, f.t), /*#__PURE__*/React.createElement("p", null, f.d))))));
}

// ---- Showcase split ----
function Showcase() {
  return /*#__PURE__*/React.createElement("section", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap showcase"
  }, /*#__PURE__*/React.createElement("div", {
    className: "show-copy"
  }, /*#__PURE__*/React.createElement("p", {
    className: "eyebrow"
  }, "Root Cause Analysis"), /*#__PURE__*/React.createElement("h2", null, "Know which lever to pull \u2014 in seconds."), /*#__PURE__*/React.createElement("p", null, "When a quality variable drifts, ProcessMiner ranks every contributing process tag by influence, so your engineers diagnose root cause in seconds instead of combing through historians for hours."), /*#__PURE__*/React.createElement("div", {
    className: "show-list"
  }, ['Influence-ranked tag table with out-of-range filtering', 'Grade-change markers aligned across every chart', 'Actual vs. predicted overlays on a single timeline'].map(x => /*#__PURE__*/React.createElement("div", {
    className: "show-li",
    key: x
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check-circle-2",
    size: 18
  }), /*#__PURE__*/React.createElement("span", null, x))))), /*#__PURE__*/React.createElement(RCAPanel, null)));
}
function RCAPanel() {
  const rows = [['Headbox Consistency', 92, '#E56A54'], ['Steam Pressure — Dryer 3', 74, '#005EB8'], ['Refiner Load', 61, '#005EB8'], ['Stock Flow Rate', 48, '#888780'], ['Couch Vacuum', 33, '#888780']];
  return /*#__PURE__*/React.createElement("div", {
    className: "pm-card",
    style: {
      padding: 0,
      overflow: 'hidden',
      border: '1px solid var(--pm-line-lt)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#1A1A1A',
      color: '#fff',
      padding: '16px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--pm-font-heading)',
      fontWeight: 600,
      fontSize: 13,
      letterSpacing: '.1em',
      textTransform: 'uppercase'
    }
  }, "Tag Influence"), /*#__PURE__*/React.createElement("span", {
    className: "pm-chip pm-chip--above",
    style: {
      fontSize: 10
    }
  }, "Out of Range")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 0'
    }
  }, rows.map(([name, val, color]) => /*#__PURE__*/React.createElement("div", {
    key: name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '11px 20px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: '0 0 168px',
      fontSize: 13.5,
      color: '#1A1A1A'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 8,
      background: '#EFEFED',
      borderRadius: 99,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: val + '%',
      height: '100%',
      background: color,
      borderRadius: 99
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: '0 0 38px',
      textAlign: 'right',
      fontFamily: 'var(--pm-font-body)',
      fontWeight: 600,
      fontSize: 13,
      color: '#56564F'
    }
  }, val, "%")))));
}
window.Trust = Trust;
window.Features = Features;
window.Showcase = Showcase;
window.RCAPanel = RCAPanel;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-website/Sections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/processminer-app/Charts.jsx
try { (() => {
/* global React */

// Large Real-Time Prediction chart — brand dataviz spec
function PredictionChartLg() {
  const W = 920,
    H = 320,
    padL = 44,
    padR = 16,
    padT = 18,
    padB = 30;
  const x = i => padL + i * ((W - padL - padR) / 23);
  const y = v => padT + (1 - (v - 28) / 16) * (H - padT - padB); // value range 28..44
  // prediction series (24 pts)
  const pred = [36.4, 36.1, 35.8, 36.2, 36.6, 36.3, 35.9, 35.5, 36.0, 36.4, 36.8, 37.1, 36.7, 36.2, 35.8, 35.4, 35.9, 36.3, 36.7, 37.0, 36.6, 36.3, 36.1, 36.5];
  const measured = [null, 35.9, null, 36.5, null, 36.0, null, 34.6, null, 36.2, null, 37.4, null, 36.0, null, 33.8, null, 36.1, null, 37.2, null, 36.1, null, 36.5];
  const predPts = pred.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  const tgtHi = y(38),
    tgtLo = y(34),
    mean = y(36);
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${W} ${H}`,
    style: {
      width: '100%',
      height: 'auto',
      display: 'block'
    }
  }, [30, 34, 38, 42].map(v => /*#__PURE__*/React.createElement("g", {
    key: v
  }, /*#__PURE__*/React.createElement("line", {
    x1: padL,
    y1: y(v),
    x2: W - padR,
    y2: y(v),
    stroke: "#F0F0EE",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("text", {
    x: padL - 8,
    y: y(v) + 4,
    textAnchor: "end",
    fontSize: "10",
    fill: "#888780",
    fontFamily: "Inter"
  }, v))), /*#__PURE__*/React.createElement("rect", {
    x: x(7),
    y: padT,
    width: x(8) - x(7),
    height: H - padT - padB,
    fill: "rgba(229,106,84,0.10)"
  }), /*#__PURE__*/React.createElement("rect", {
    x: padL,
    y: tgtHi,
    width: W - padL - padR,
    height: tgtLo - tgtHi,
    fill: "rgba(0,183,79,0.08)"
  }), /*#__PURE__*/React.createElement("line", {
    x1: padL,
    y1: tgtHi,
    x2: W - padR,
    y2: tgtHi,
    stroke: "#888780",
    strokeWidth: "1",
    strokeDasharray: "5 4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: padL,
    y1: tgtLo,
    x2: W - padR,
    y2: tgtLo,
    stroke: "#888780",
    strokeWidth: "1",
    strokeDasharray: "5 4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: padL,
    y1: mean,
    x2: W - padR,
    y2: mean,
    stroke: "#1A1A1A",
    strokeWidth: "1.2",
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: predPts,
    fill: "none",
    stroke: "#00B74F",
    strokeWidth: "2.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), pred.map((v, i) => /*#__PURE__*/React.createElement("circle", {
    key: 'p' + i,
    cx: x(i),
    cy: y(v),
    r: "2.6",
    fill: "#00B74F"
  })), measured.map((v, i) => v == null ? null : /*#__PURE__*/React.createElement("circle", {
    key: 'm' + i,
    cx: x(i),
    cy: y(v),
    r: v > 38 || v < 34 ? 5 : 4,
    fill: v > 38 || v < 34 ? '#E56A54' : '#F5C832',
    stroke: "#fff",
    strokeWidth: "1.5"
  })), [0, 6, 12, 18, 23].map(i => /*#__PURE__*/React.createElement("text", {
    key: 'x' + i,
    x: x(i),
    y: H - 8,
    textAnchor: "middle",
    fontSize: "10",
    fill: "#888780",
    fontFamily: "Inter"
  }, `${13 + Math.floor(i / 6) * 0}:${String(i * 2).padStart(2, '0')}`.length ? `${(13 + Math.floor(i / 4)) % 24}:00` : '')));
}

// Root Cause Analysis chart — blue actual line, red limits, grade-change markers
function RCAChart() {
  const W = 920,
    H = 300,
    padL = 44,
    padR = 16,
    padT = 18,
    padB = 28;
  const x = i => padL + i * ((W - padL - padR) / 23);
  const y = v => padT + (1 - (v - 40) / 40) * (H - padT - padB); // 40..80
  const actual = [62, 64, 61, 66, 68, 65, 70, 72, 69, 58, 55, 60, 63, 67, 71, 74, 72, 68, 64, 61, 59, 63, 66, 64];
  const pts = actual.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${W} ${H}`,
    style: {
      width: '100%',
      height: 'auto',
      display: 'block'
    }
  }, [48, 56, 64, 72].map(v => /*#__PURE__*/React.createElement("g", {
    key: v
  }, /*#__PURE__*/React.createElement("line", {
    x1: padL,
    y1: y(v),
    x2: W - padR,
    y2: y(v),
    stroke: "#F0F0EE",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("text", {
    x: padL - 8,
    y: y(v) + 4,
    textAnchor: "end",
    fontSize: "10",
    fill: "#888780",
    fontFamily: "Inter"
  }, v))), /*#__PURE__*/React.createElement("rect", {
    x: x(9),
    y: padT,
    width: x(11) - x(9),
    height: H - padT - padB,
    fill: "rgba(229,106,84,0.10)"
  }), /*#__PURE__*/React.createElement("line", {
    x1: padL,
    y1: y(75),
    x2: W - padR,
    y2: y(75),
    stroke: "#E56A54",
    strokeWidth: "1.4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: padL,
    y1: y(50),
    x2: W - padR,
    y2: y(50),
    stroke: "#E56A54",
    strokeWidth: "1.4"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: pts,
    fill: "none",
    stroke: "#005EB8",
    strokeWidth: "2.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), actual.map((v, i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: x(i),
    cy: y(v),
    r: "3",
    fill: "#005EB8"
  })), [5, 15].map(i => /*#__PURE__*/React.createElement("g", {
    key: 'g' + i
  }, /*#__PURE__*/React.createElement("line", {
    x1: x(i),
    y1: padT,
    x2: x(i),
    y2: H - padB,
    stroke: "#005EB8",
    strokeWidth: "1",
    strokeDasharray: "3 3",
    opacity: "0.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: x(i),
    cy: y(actual[i]),
    r: "6",
    fill: "#fff",
    stroke: "#005EB8",
    strokeWidth: "2"
  }))));
}

// step-line sparkline for Tag Explorer
function Sparkline({
  data,
  color = '#005EB8',
  w = 110,
  h = 30,
  filledLast = true
}) {
  const min = Math.min(...data),
    max = Math.max(...data),
    rng = max - min || 1;
  const x = i => i * (w / (data.length - 1));
  const y = v => h - 3 - (v - min) / rng * (h - 6);
  let d = `M ${x(0)} ${y(data[0])}`;
  for (let i = 1; i < data.length; i++) {
    d += ` L ${x(i)} ${y(data[i - 1])} L ${x(i)} ${y(data[i])}`;
  }
  return /*#__PURE__*/React.createElement("svg", {
    width: w,
    height: h,
    style: {
      display: 'block',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: d,
    fill: "none",
    stroke: color,
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), filledLast && /*#__PURE__*/React.createElement("circle", {
    cx: x(data.length - 1),
    cy: y(data[data.length - 1]),
    r: "2.6",
    fill: color
  }));
}
window.PredictionChartLg = PredictionChartLg;
window.RCAChart = RCAChart;
window.Sparkline = Sparkline;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/processminer-app/Charts.jsx", error: String((e && e.message) || e) }); }

// ui_kits/processminer-app/Icon.jsx
try { (() => {
/* global React, lucide */
/* React-owned Lucide icon. Renders the SVG itself so React never has its
   DOM mutated out from under it (the createIcons() pattern desyncs
   reconciliation and strands className/style updates on the wrong nodes). */
function pmIconInner(name) {
  const key = String(name).split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
  const node = window.lucide && lucide.icons && (lucide.icons[key] || lucide.icons[name]) || null;
  if (!node) return '';
  try {
    return lucide.createElement(node).innerHTML;
  } catch (e) {
    return '';
  }
}
function Icon({
  name,
  size = 18,
  color,
  strokeWidth = 2,
  style,
  className
}) {
  const inner = React.useMemo(() => pmIconInner(name), [name]);
  return /*#__PURE__*/React.createElement("svg", {
    className: className,
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color || 'currentColor',
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: 'block',
      flexShrink: 0,
      ...(style || {})
    },
    dangerouslySetInnerHTML: {
      __html: inner
    }
  });
}
window.Icon = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/processminer-app/Icon.jsx", error: String((e && e.message) || e) }); }

// ui_kits/processminer-app/Sidebar.jsx
try { (() => {
/* global React */
const Icon = window.Icon;
function Sidebar({
  view,
  setView
}) {
  const groups = [['Monitor', [['dashboard', 'Dashboard', 'layout-dashboard'], ['prediction', 'Real-Time Prediction', 'activity'], ['rca', 'Root Cause Analysis', 'git-branch'], ['explorer', 'Tag Explorer', 'search']]], ['Operate', [['alerts', 'Alerts', 'bell'], ['control', 'Automated Control', 'sliders-horizontal'], ['settings', 'Settings', 'settings']]]];
  return /*#__PURE__*/React.createElement("aside", {
    className: "sidebar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sb-logo"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-primary-white.png",
    alt: "ProcessMiner"
  })), groups.map(([label, items]) => /*#__PURE__*/React.createElement("div", {
    key: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "sb-sect"
  }, label), /*#__PURE__*/React.createElement("nav", {
    className: "sb-nav"
  }, items.map(([id, name, icon]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: 'sb-item' + (view === id ? ' active' : ''),
    onClick: () => setView(id)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 18
  }), name))))), /*#__PURE__*/React.createElement("div", {
    className: "sb-foot"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logomark-profile.png",
    alt: ""
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "nm"
  }, "M. Reyes"), /*#__PURE__*/React.createElement("div", {
    className: "rl"
  }, "Process Engineer"))));
}
function Topbar({
  title,
  line,
  setLine
}) {
  const lines = ['PM2 — Paper Machine 2', 'PM1 — Paper Machine 1', 'BL3 — Bleach Line 3'];
  return /*#__PURE__*/React.createElement("div", {
    className: "topbar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tb-title"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "tb-spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "select",
    onClick: () => setLine((line + 1) % lines.length)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "factory",
    size: 15
  }), lines[line], /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    className: "select"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 15
  }), "Last 4 hours", /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    className: "tb-icon"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "bell",
    size: 19
  }), /*#__PURE__*/React.createElement("span", {
    className: "tb-dot"
  })), /*#__PURE__*/React.createElement("div", {
    className: "tb-icon"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "help-circle",
    size: 19
  })));
}
window.Sidebar = Sidebar;
window.Topbar = Topbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/processminer-app/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/processminer-app/Views.jsx
try { (() => {
/* global React, PredictionChartLg, RCAChart, Sparkline */
const Icon = window.Icon;
const {
  useState
} = React;
function StatusCards() {
  return /*#__PURE__*/React.createElement("div", {
    className: "grid-3",
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sc on"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, "Reel Brightness"), /*#__PURE__*/React.createElement("div", {
    className: "rng"
  }, "Target 34.0 \u2013 38.0 ISO"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "36.5", /*#__PURE__*/React.createElement("small", null, "ISO")), /*#__PURE__*/React.createElement("span", {
    className: "b"
  }, "On Target"), /*#__PURE__*/React.createElement("div", {
    className: "ts"
  }, "Updated 14:00 \xB7 next in 42s")), /*#__PURE__*/React.createElement("div", {
    className: "sc below"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, "Moisture"), /*#__PURE__*/React.createElement("div", {
    className: "rng"
  }, "Target 4.2 \u2013 5.0 %"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "3.9", /*#__PURE__*/React.createElement("small", null, "%")), /*#__PURE__*/React.createElement("span", {
    className: "b"
  }, "Below Target"), /*#__PURE__*/React.createElement("div", {
    className: "ts"
  }, "Updated 14:00 \xB7 next in 42s")), /*#__PURE__*/React.createElement("div", {
    className: "sc above"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, "Basis Weight"), /*#__PURE__*/React.createElement("div", {
    className: "rng"
  }, "Target 48 \u2013 52 g/m\xB2"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "54.1", /*#__PURE__*/React.createElement("small", null, "g/m\xB2")), /*#__PURE__*/React.createElement("span", {
    className: "b"
  }, "Above Target"), /*#__PURE__*/React.createElement("div", {
    className: "ts"
  }, "Updated 14:00 \xB7 next in 42s")));
}
function PredictionView() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StatusCards, null), /*#__PURE__*/React.createElement("div", {
    className: "panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eb"
  }, "Real-Time Prediction"), /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 4
    }
  }, "Reel Brightness \u2014 ISO")), /*#__PURE__*/React.createElement("div", {
    className: "tb-spacer",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "pm-chip pm-chip--on"
  }, "On Target")), /*#__PURE__*/React.createElement("div", {
    className: "panel-body",
    style: {
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement(PredictionChartLg, null)), /*#__PURE__*/React.createElement("div", {
    className: "legend"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ln",
    style: {
      borderColor: '#00B74F'
    }
  }), "Prediction"), /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ln",
    style: {
      borderColor: '#1A1A1A',
      opacity: .6
    }
  }), "Mean"), /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ln dash",
    style: {
      borderColor: '#888780'
    }
  }), "Spec limits"), /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sw",
    style: {
      background: '#F5C832'
    }
  }), "In-range measurement"), /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sw",
    style: {
      background: '#E56A54'
    }
  }), "Out-of-range"), /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sw",
    style: {
      background: 'rgba(229,106,84,0.25)',
      borderRadius: 3
    }
  }), "Machine break"))));
}
const RCA_ROWS = [['Headbox Consistency', 92, 'out', '#E56A54', '0.41 → 0.58'], ['Steam Pressure — Dryer 3', 74, 'out', '#005EB8', '128 → 141 psi'], ['Refiner Load — Line A', 61, 'in', '#005EB8', '312 kW'], ['Stock Flow Rate', 48, 'in', '#005EB8', '1,840 L/min'], ['Couch Vacuum', 33, 'in', '#888780', '−62 kPa'], ['Wire Speed', 21, 'in', '#888780', '912 m/min']];
function RCAView() {
  const [filter, setFilter] = useState('all');
  const tabs = [['all', 'All'], ['out', 'Out of Range'], ['above', 'Above'], ['below', 'Below']];
  const rows = RCA_ROWS.filter(r => filter === 'all' ? true : r[2] === 'out');
  return /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gridTemplateColumns: '1fr'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eb"
  }, "Root Cause Analysis"), /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 4
    }
  }, "Brightness deviation \u2014 actual vs. limits")), /*#__PURE__*/React.createElement("div", {
    className: "tb-spacer",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "pm-chip pm-chip--above"
  }, "2 grade changes")), /*#__PURE__*/React.createElement("div", {
    className: "panel-body",
    style: {
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement(RCAChart, null)), /*#__PURE__*/React.createElement("div", {
    className: "legend"
  }, /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ln",
    style: {
      borderColor: '#005EB8'
    }
  }), "Actual measurement"), /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ln",
    style: {
      borderColor: '#E56A54'
    }
  }), "Control limits"), /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sw",
    style: {
      background: '#fff',
      border: '2px solid #005EB8'
    }
  }), "Grade change"), /*#__PURE__*/React.createElement("span", {
    className: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sw",
    style: {
      background: 'rgba(229,106,84,0.25)',
      borderRadius: 3
    }
  }), "Machine break"))), /*#__PURE__*/React.createElement("div", {
    className: "panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Tag Influence"), /*#__PURE__*/React.createElement("div", {
    className: "tb-spacer",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "tabs"
  }, tabs.map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: 'tab' + (filter === id ? ' active' : ''),
    onClick: () => setFilter(id)
  }, label)))), /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Process Tag"), /*#__PURE__*/React.createElement("th", null, "Influence"), /*#__PURE__*/React.createElement("th", null, "Current"), /*#__PURE__*/React.createElement("th", null, "Status"))), /*#__PURE__*/React.createElement("tbody", null, rows.map(([name, val, status, color, cur]) => /*#__PURE__*/React.createElement("tr", {
    key: name
  }, /*#__PURE__*/React.createElement("td", {
    className: "tag-name"
  }, name), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "infl"
  }, /*#__PURE__*/React.createElement("span", {
    className: "infl-bar"
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: val + '%',
      background: color
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: '#56564F'
    }
  }, val, "%"))), /*#__PURE__*/React.createElement("td", {
    style: {
      color: '#56564F'
    }
  }, cur), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: 'pill ' + (status === 'out' ? 'out' : 'in')
  }, status === 'out' ? 'Out of range' : 'In range'))))))));
}
const TAGS = [['Reel Brightness', '36.5 ISO', '#00B74F', [35, 36, 35.5, 36.2, 36.8, 36.3, 35.9, 36.5, 37, 36.6, 36.5]], ['Moisture Content', '3.9 %', '#005EB8', [4.6, 4.4, 4.5, 4.2, 4.1, 4.0, 4.2, 4.0, 3.9, 3.8, 3.9]], ['Basis Weight', '54.1 g/m²', '#E56A54', [50, 51, 50.5, 52, 53, 52.5, 53.5, 54, 53.8, 54.2, 54.1]], ['Headbox Consistency', '0.58', '#005EB8', [0.42, 0.44, 0.43, 0.48, 0.5, 0.52, 0.55, 0.54, 0.57, 0.58, 0.58]], ['Steam Pressure D3', '141 psi', '#005EB8', [128, 130, 129, 133, 136, 138, 140, 139, 141, 140, 141]], ['Refiner Load A', '312 kW', '#00B2A9', [300, 305, 302, 308, 310, 309, 311, 313, 312, 314, 312]], ['Stock Flow Rate', '1840 L/min', '#005EB8', [1800, 1820, 1810, 1835, 1840, 1838, 1842, 1845, 1840, 1843, 1840]], ['Wire Speed', '912 m/min', '#888780', [905, 908, 906, 910, 912, 911, 913, 912, 914, 912, 912]]];
function TagExplorerView() {
  const [sel, setSel] = useState(0);
  const t = TAGS[sel];
  return /*#__PURE__*/React.createElement("div", {
    className: "te"
  }, /*#__PURE__*/React.createElement("div", {
    className: "te-list"
  }, /*#__PURE__*/React.createElement("div", {
    className: "te-search"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 16
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search 2,847 tags\u2026"
  })), TAGS.map((tg, i) => /*#__PURE__*/React.createElement("div", {
    key: tg[0],
    className: 'te-row' + (i === sel ? ' sel' : ''),
    onClick: () => setSel(i)
  }, /*#__PURE__*/React.createElement(Sparkline, {
    data: tg[3],
    color: i === sel ? '#fff' : tg[2],
    w: 70,
    h: 26
  }), /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nm"
  }, tg[0]), /*#__PURE__*/React.createElement("div", {
    className: "val"
  }, tg[1]))))), /*#__PURE__*/React.createElement("div", {
    className: "panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eb"
  }, "Tag Explorer"), /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 4
    }
  }, t[0]))), /*#__PURE__*/React.createElement("div", {
    className: "panel-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "metric"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Current"), /*#__PURE__*/React.createElement("div", {
    className: "vv",
    style: {
      color: t[2]
    }
  }, t[1])), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "4-hr min"), /*#__PURE__*/React.createElement("div", {
    className: "vv"
  }, Math.min(...t[3]))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "4-hr max"), /*#__PURE__*/React.createElement("div", {
    className: "vv"
  }, Math.max(...t[3]))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Samples"), /*#__PURE__*/React.createElement("div", {
    className: "vv"
  }, "2,847"))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid #F1F1EF',
      paddingTop: 18
    }
  }, /*#__PURE__*/React.createElement(BigSpark, {
    data: t[3],
    color: t[2]
  })))));
}
function BigSpark({
  data,
  color
}) {
  const W = 860,
    H = 240,
    p = 30;
  const min = Math.min(...data),
    max = Math.max(...data),
    rng = max - min || 1;
  const x = i => p + i * ((W - p * 2) / (data.length - 1));
  const y = v => p + (1 - (v - min) / rng) * (H - p * 2);
  let d = `M ${x(0)} ${y(data[0])}`;
  for (let i = 1; i < data.length; i++) {
    d += ` L ${x(i)} ${y(data[i - 1])} L ${x(i)} ${y(data[i])}`;
  }
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${W} ${H}`,
    style: {
      width: '100%',
      height: 'auto',
      display: 'block'
    }
  }, [0, 0.5, 1].map(f => {
    const v = min + rng * f;
    return /*#__PURE__*/React.createElement("line", {
      key: f,
      x1: p,
      y1: y(v),
      x2: W - p,
      y2: y(v),
      stroke: "#F0F0EE"
    });
  }), /*#__PURE__*/React.createElement("path", {
    d: d,
    fill: "none",
    stroke: color,
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: x(data.length - 1),
    cy: y(data[data.length - 1]),
    r: "4.5",
    fill: color
  }));
}
function DashboardView() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StatusCards, null), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      gridTemplateColumns: '1.6fr 1fr'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eb"
  }, "Real-Time Prediction"), /*#__PURE__*/React.createElement("h3", {
    style: {
      marginTop: 4
    }
  }, "Reel Brightness \u2014 ISO"))), /*#__PURE__*/React.createElement("div", {
    className: "panel-body",
    style: {
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement(PredictionChartLg, null))), /*#__PURE__*/React.createElement("div", {
    className: "panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Top Influencers")), /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("tbody", null, RCA_ROWS.slice(0, 5).map(([name, val, status, color]) => /*#__PURE__*/React.createElement("tr", {
    key: name
  }, /*#__PURE__*/React.createElement("td", {
    className: "tag-name",
    style: {
      paddingRight: 6
    }
  }, name), /*#__PURE__*/React.createElement("td", {
    style: {
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "infl"
  }, /*#__PURE__*/React.createElement("span", {
    className: "infl-bar",
    style: {
      width: 64
    }
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: val + '%',
      background: color
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      color: '#56564F'
    }
  }, val, "%"))))))))));
}
window.PredictionView = PredictionView;
window.RCAView = RCAView;
window.TagExplorerView = TagExplorerView;
window.DashboardView = DashboardView;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/processminer-app/Views.jsx", error: String((e && e.message) || e) }); }

})();
