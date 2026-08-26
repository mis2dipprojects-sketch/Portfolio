// import React, { useState, useEffect } from "react";
// import {
//   Building2, Cog, Sparkles, HardHat, PenTool, Globe, Smartphone, Workflow,
//   Layers, Cloud, Shield, CheckCircle2, ArrowRight, Menu, X, Mail, Phone,
//   MessageCircle, Ruler, Compass, FileText, Database,
//   TrendingUp, Users, ClipboardList, Truck, GraduationCap, HeartPulse,
//   Factory, Briefcase, Server, RefreshCw, BarChart3, Bot,
//   GitBranch, Boxes, MapPin, Send
// } from "lucide-react";

// /* ------------------------------------------------------------------ */
// /* DATA                                                                */
// /* ------------------------------------------------------------------ */

// /* Discipline color coding — mirrors how real engineering drawing sets
//    assign a distinct color per discipline (civil, structural, MEP...).
//    Each section below "owns" one of these the way a sheet index would. */
// const THEME = {
//   about:        "#1E3FA6", // blueprint blue
//   services:     "#6A3FA0", // violet
//   products:     "#B8842A", // drafting gold
//   process:      "#0E8F82", // teal
//   industries:   "#B0442F", // brick red
//   integrations: "#1C7FA6", // cyan
//   ai:           "#9A2E72", // plum
//   deployment:   "#3F7D4A", // green
//   why:          "#C1652E", // amber-orange
//   portfolio:    "#3651A0", // indigo
//   packages:     "#8A6A2F", // bronze
//   contact:      "#0B0E14", // ink
// };

// const SHEETS = [
//   { id: "about", n: "02", label: "About" },
//   { id: "services", n: "03", label: "Services" },
//   { id: "products", n: "04", label: "Products" },
//   { id: "process", n: "05", label: "How We Work" },
//   { id: "industries", n: "06", label: "Industries" },
//   { id: "integrations", n: "07", label: "Integrations" },
//   { id: "ai", n: "08", label: "AI Transformation" },
//   { id: "deployment", n: "09", label: "Deployment" },
//   { id: "why", n: "10", label: "Why Us" },
//   { id: "portfolio", n: "11", label: "Portfolio" },
//   { id: "packages", n: "12", label: "Packages" },
//   { id: "contact", n: "13", label: "Contact" },
// ];

// const SERVICE_TABS = [
//   {
//     key: "crm",
//     icon: Building2,
//     title: "CRM Solutions",
//     sub: "For teams that live and die by their pipeline.",
//     fit: "Trading, services, agencies, distributors, consultants",
//     items: ["Customer management", "Lead management", "Sales pipeline", "Quotations", "Follow-ups", "Customer communication", "Sales reports", "Support desk", "Marketing automation"],
//   },
//   {
//     key: "erp",
//     icon: Cog,
//     title: "ERP Solutions",
//     sub: "One system running finance, stock and people together.",
//     fit: "SMEs, manufacturers, distributors, contractors, scaling companies",
//     items: ["Finance & accounting", "Purchase", "Sales", "Inventory", "Warehouse", "HR & payroll", "Projects", "Expenses", "Assets", "Approvals & reporting"],
//   },
//   {
//     key: "ai",
//     icon: Sparkles,
//     title: "AI Solutions",
//     sub: "The layer that reads, answers and writes for your team.",
//     fit: "Any business sitting on data it doesn't have time to read",
//     items: ["AI business assistants", "AI document processing", "AI data analysis", "AI chatbots", "AI report generation", "AI-powered search", "AI workflow automation", "Predictive analytics", "AI inside your CRM/ERP"],
//   },
//   {
//     key: "construction",
//     icon: HardHat,
//     title: "Construction & Civil Engineering",
//     sub: "Purpose-built for sites, not adapted from generic ERP.",
//     fit: "Contractors, EPC firms, developers, consultants",
//     items: ["Construction ERP", "Project management", "BOQ management", "Estimation", "Daily progress reports", "Billing", "Material & labour management", "Site & contractor management", "Drawing & document management", "Quantity/measurement tracking", "AI construction analysis"],
//   },
//   {
//     key: "cad",
//     icon: PenTool,
//     title: "CAD / BIM / Engineering",
//     sub: "Where drawings become structured, usable data.",
//     fit: "Design offices, contractors, engineering consultancies",
//     items: ["AutoCAD integration", "Civil 3D integration", "Revit / BIM integration", "Drawing data extraction", "CAD automation", "Quantity extraction", "Engineering document processing", "AI-assisted engineering workflows"],
//   },
//   {
//     key: "web",
//     icon: Globe,
//     title: "Web Applications",
//     sub: "The portals and dashboards your business runs on daily.",
//     fit: "Any team that needs a private, purpose-built application",
//     items: ["Admin portals", "Customer portals", "Employee portals", "Project portals", "Dashboards", "Booking systems", "Management systems", "Internal tools"],
//   },
//   {
//     key: "mobile",
//     icon: Smartphone,
//     title: "Mobile Applications",
//     sub: "For the people who aren't sitting at a desk.",
//     fit: "Field teams, sales reps, site staff, customer-facing teams",
//     items: ["Android", "iOS", "Field-worker apps", "Sales apps", "Customer apps", "Construction site apps", "Employee apps"],
//   },
//   {
//     key: "automation",
//     icon: Workflow,
//     title: "Business Automation",
//     sub: "Stop moving the same data between five different apps.",
//     fit: "Any process that still runs on Excel, email and habit",
//     items: ["Workflow automation", "Approval automation", "Email automation", "Document automation", "Data synchronization", "Report automation", "API integrations"],
//   },
// ];

// const PRODUCTS = [
//   { icon: Compass, name: "Civil AI", tag: "AI-powered construction platform", items: ["Construction document analysis", "AI assistance", "Project management", "Engineering workflows", "Automated reports", "Drawing / CAD integration"] },
//   { icon: ClipboardList, name: "Project Management Portal", tag: "Centralized project system", items: ["Projects & tasks", "Documents", "Team management", "Progress tracking", "Reports", "Dashboard"] },
//   { icon: Users, name: "CRM Platform", tag: "Customer & sales management", items: ["Leads", "Customers", "Sales pipeline", "Quotations", "Follow-ups", "Reports"] },
//   { icon: Layers, name: "Business ERP", tag: "Integrated enterprise management", items: ["Finance", "HR", "Inventory", "Purchase", "Sales", "Projects", "Reporting"] },
// ];

// const PROCESS = [
//   { n: "01", title: "Discover", desc: "We learn how your business actually runs, not how the org chart says it runs." },
//   { n: "02", title: "Design", desc: "Workflows and UI/UX get mapped before a line of code is written." },
//   { n: "03", title: "Develop", desc: "Your software gets built — in sprints you can see and react to." },
//   { n: "04", title: "Integrate", desc: "We connect what you already use instead of asking you to replace it." },
//   { n: "05", title: "Deploy", desc: "Cloud, on-premise, or a mix — deployed on your terms." },
//   { n: "06", title: "Support", desc: "Maintenance, updates and improvements, on an ongoing basis." },
// ];

// const INDUSTRIES = [
//   { icon: HardHat, name: "Construction", desc: "ERP · Project Management · BOQ · DPR · CAD/BIM · Site Management" },
//   { icon: Factory, name: "Manufacturing", desc: "ERP · Inventory · Production · Procurement · Quality" },
//   { icon: Briefcase, name: "Corporate", desc: "CRM · HR · Finance · Workflow · Document Management" },
//   { icon: Truck, name: "Trading & Distribution", desc: "CRM · Inventory · Sales · Purchase · Billing" },
//   { icon: HeartPulse, name: "Healthcare", desc: "Patient Management · Appointments · Billing · Reports" },
//   { icon: GraduationCap, name: "Education", desc: "Student Management · Fees · Attendance · LMS" },
//   { icon: Truck, name: "Logistics", desc: "Fleet · Delivery · Tracking · Inventory · Billing" },
//   { icon: Briefcase, name: "Professional Services", desc: "CRM · Projects · Timesheets · Billing · Documents" },
// ];

// const INTEGRATIONS = ["Google Workspace", "Microsoft 365", "WhatsApp", "Email", "Payment Gateways", "Accounting Software", "Cloud Storage", "CAD / BIM", "Public APIs", "Existing ERP / CRM"];

// const DEPLOYMENT = [
//   { icon: Cloud, name: "Cloud", desc: "Access your system from anywhere, on any device." },
//   { icon: Server, name: "On-Premise", desc: "Installed and run entirely on your own infrastructure." },
//   { icon: RefreshCw, name: "Hybrid", desc: "Cloud and local systems, working together." },
//   { icon: Boxes, name: "SaaS", desc: "Simple monthly or yearly subscription, no infrastructure to manage." },
// ];

// const WHY_US = [
//   { icon: PenTool, title: "Custom Built", desc: "Software designed around your business — not the other way around." },
//   { icon: Sparkles, title: "AI Ready", desc: "Modern AI capability built into everyday workflows, not bolted on." },
//   { icon: TrendingUp, title: "Scalable", desc: "Start with what you need now. Expand as the business grows." },
//   { icon: GitBranch, title: "Integration Friendly", desc: "Connects to the tools and services you already run on." },
//   { icon: Shield, title: "Secure", desc: "Role-based access, authentication and full audit trails." },
//   { icon: CheckCircle2, title: "Long-Term Support", desc: "Maintenance and continuous development, long after go-live." },
// ];

// const PROJECTS = [
//   {
//     name: "SitePulse — Construction ERP",
//     problem: "A mid-size contractor tracked BOQs, DPRs and material issues across six spreadsheets that never agreed with each other.",
//     solution: "A construction ERP with live site data, BOQ-linked billing, and daily progress capture from the field.",
//     tech: ["React", "Node.js", "PostgreSQL", "AI"],
//     features: ["BOQ-linked billing", "Daily progress reports", "Material & labour tracking", "Contractor management", "Drawing repository", "Live site dashboard"],
//     result: "Billing cycles that took 9 days now close in under 2, with far fewer disputed quantities.",
//   },
//   {
//     name: "Civil AI — Drawing Intelligence",
//     problem: "Engineers were spending hours manually extracting quantities and specs from AutoCAD and Revit drawings.",
//     solution: "An AI layer that reads CAD/BIM files directly and turns drawings into structured, searchable project data.",
//     tech: ["Python", "AI", "Civil 3D API", "Cloud"],
//     features: ["Drawing data extraction", "Automated quantity takeoff", "Revit / BIM integration", "AI-assisted review", "Document search"],
//     result: "Quantity extraction that took a full day now takes minutes, with a clear audit trail back to the source drawing.",
//   },
//   {
//     name: "Northline CRM + Automation",
//     problem: "A distribution company was chasing leads through WhatsApp, email and memory — with no shared pipeline.",
//     solution: "A CRM with automated follow-ups, quotation generation and a sales pipeline the whole team can see.",
//     tech: ["React", "Python", "PostgreSQL", "API integrations"],
//     features: ["Lead & pipeline management", "Automated follow-ups", "Quotation generation", "WhatsApp integration", "Sales reporting"],
//     result: "Lead response time dropped from an average of two days to under two hours.",
//   },
// ];

// const PACKAGES = [
//   { tier: "Starter", fit: "Small businesses", includes: "CRM + basic management", featured: false },
//   { tier: "Business", fit: "Growing companies", includes: "CRM + ERP + automation", featured: true },
//   { tier: "Enterprise", fit: "Large organizations", includes: "Custom ERP + integrations + AI", featured: false },
//   { tier: "Custom", fit: "Special requirements", includes: "Fully customized software", featured: false },
// ];

// /* ------------------------------------------------------------------ */
// /* SMALL PRIMITIVES                                                    */
// /* ------------------------------------------------------------------ */

// function Crosshairs() {
//   return (
//     <>
//       <span className="cross cross-tl" aria-hidden="true" />
//       <span className="cross cross-tr" aria-hidden="true" />
//       <span className="cross cross-bl" aria-hidden="true" />
//       <span className="cross cross-br" aria-hidden="true" />
//     </>
//   );
// }

// /* Animated tracing border — a dashed stroke that slowly travels the
//    perimeter of the sheet, like a plotter pen re-drawing the border.
//    Color is driven by the section's discipline color. */
// function TraceBorder() {
//   return (
//     <svg className="trace-border" preserveAspectRatio="none" aria-hidden="true">
//       <rect x="0.75" y="0.75" width="calc(100% - 1.5px)" height="calc(100% - 1.5px)" />
//     </svg>
//   );
// }

// function SheetHeader({ n, title, kicker }) {
//   return (
//     <div className="sheet-header">
//       <div className="sheet-header-top">
//         <span className="mono sheet-tag">SHEET {n} / 13</span>
//         <span className="mono sheet-tag sheet-tag-right">KDS—PORTFOLIO</span>
//       </div>
//       <div className="sheet-header-main">
//         {kicker && <span className="mono kicker">{kicker}</span>}
//         <h2 className="sheet-title">{title}</h2>
//       </div>
//       <div className="rule" />
//     </div>
//   );
// }

// function Sheet({ id, n, title, kicker, children, className = "", accent }) {
//   return (
//     <section id={id} className={`sheet ${className}`} style={{ "--local": accent }}>
//       <span className="disc-tab" />
//       <TraceBorder />
//       <Crosshairs />
//       <div className="sheet-inner">
//         <SheetHeader n={n} title={title} kicker={kicker} />
//         {children}
//       </div>
//     </section>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* MAIN COMPONENT                                                      */
// /* ------------------------------------------------------------------ */

// export default function Portfolio() {
//   const [navOpen, setNavOpen] = useState(false);
//   const [active, setActive] = useState("about");
//   const [tab, setTab] = useState(SERVICE_TABS[0].key);

//   useEffect(() => {
//     const ids = ["about", ...SHEETS.map((s) => s.id)];
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) setActive(entry.target.id);
//         });
//       },
//       { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
//     );
//     ids.forEach((id) => {
//       const el = document.getElementById(id);
//       if (el) observer.observe(el);
//     });
//     return () => observer.disconnect();
//   }, []);

//   const scrollTo = (id) => {
//     setNavOpen(false);
//     document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
//   };

//   const activeTab = SERVICE_TABS.find((t) => t.key === tab);

//   return (
//     <div className="kds-root">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

//         .kds-root {
//           --bg: #E4E7ED;
//           --surface: #F7F8FA;
//           --ink: #14171F;
//           --ink-soft: #4B5566;
//           --ink-faint: #7C8598;
//           --line: #CBD2DE;
//           --line-strong: #A8B2C4;
//           --primary: #1E3FA6;
//           --primary-deep: #12296E;
//           --accent: #0E8F82;
//           font-family: 'Inter', sans-serif;
//           background: var(--bg);
//           color: var(--ink);
//           position: relative;
//           background-image:
//             linear-gradient(rgba(90,102,130,0.10) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(90,102,130,0.10) 1px, transparent 1px);
//           background-size: 40px 40px;
//           background-position: -1px -1px;
//         }
//         .kds-root * { box-sizing: border-box; }
//         .mono { font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.04em; }
//         h1, h2, h3, .display { font-family: 'Space Grotesk', sans-serif; letter-spacing: -0.01em; }
//         .kds-root a { color: inherit; text-decoration: none; }
//         .kds-root button { font-family: inherit; cursor: pointer; }

//         @media (prefers-reduced-motion: reduce) {
//           .trace-border rect { animation: none !important; }
//         }

//         /* ---------- NAV ---------- */
//         .topnav {
//           position: sticky; top: 0; z-index: 40;
//           background: rgba(228,231,237,0.92);
//           backdrop-filter: blur(8px);
//           border-bottom: 1px solid var(--line-strong);
//         }
//         .topnav-inner {
//           max-width: 1280px; margin: 0 auto;
//           display: flex; align-items: center; justify-content: space-between;
//           gap: 16px;
//           padding: 14px 24px;
//         }
//         .brand { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
//         .brand-mark {
//           width: 30px; height: 30px; border: 1.5px solid var(--ink);
//           display: flex; align-items: center; justify-content: center;
//           font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 13px;
//           position: relative; background: var(--surface);
//         }
//         .brand-mark::before, .brand-mark::after {
//           content: ''; position: absolute; background: var(--primary);
//         }
//         .brand-mark::before { width: 6px; height: 1.5px; top: -1.5px; left: -1.5px; }
//         .brand-mark::after { width: 1.5px; height: 6px; top: -1.5px; left: -1.5px; }
//         .brand-name { font-weight: 600; font-size: 15px; white-space: nowrap; }
//         .brand-sub { font-size: 10px; color: var(--ink-faint); white-space: nowrap; }
//         .nav-links { display: none; gap: 2px; align-items: center; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
//         .nav-links::-webkit-scrollbar { display: none; }
//         .nav-link {
//           font-size: 12px; font-weight: 500; color: var(--ink-soft);
//           padding: 7px 9px; border-radius: 2px; transition: color .15s, background .15s;
//           white-space: nowrap; flex-shrink: 0;
//         }
//         .nav-link:hover { color: var(--ink); background: rgba(30,63,166,0.08); }
//         .nav-link.is-active { color: var(--primary); }
//         .nav-cta {
//           display: none; align-items: center; gap: 6px;
//           background: var(--ink); color: #fff; font-size: 12.5px; font-weight: 600;
//           padding: 9px 14px; border: none; white-space: nowrap; flex-shrink: 0;
//         }
//         .nav-burger { display: flex; background: none; border: 1px solid var(--line-strong); padding: 8px; }
//         @media (min-width: 960px) {
//           .nav-links { display: flex; }
//           .nav-cta { display: inline-flex; }
//           .nav-burger { display: none; }
//         }
//         .mobile-menu {
//           border-bottom: 1px solid var(--line-strong); background: var(--surface);
//           padding: 8px 24px 16px;
//         }
//         .mobile-menu a { display: block; padding: 10px 4px; font-size: 14px; border-bottom: 1px solid var(--line); }

//         /* ---------- HERO ---------- */
//         .hero { max-width: 1200px; margin: 0 auto; padding: 64px 24px 40px; position: relative; text-align: center; display: flex; flex-direction: column; align-items: center; }
//         .hero-eyebrow {
//           display: inline-flex; align-items: center; gap: 8px;
//           font-size: 11px; color: var(--primary); border: 1px solid var(--primary);
//           padding: 5px 10px; margin-bottom: 24px; background: rgba(30,63,166,0.06);
//         }
//         .hero h1 {
//           font-size: clamp(34px, 6vw, 68px); font-weight: 700; line-height: 1.02;
//           max-width: 16ch; margin: 0 auto 20px;
//         }
//         .hero-lede { font-size: 17px; color: var(--ink-soft); max-width: 52ch; line-height: 1.6; margin: 0 auto 32px; }
//         .hero-stack { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 40px; justify-content: center; }
//         .stack-chip {
//           font-size: 12px; padding: 7px 12px; border: 1px solid var(--line-strong);
//           background: var(--surface); color: var(--ink-soft);
//         }
//         .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
//         .btn-primary {
//           display: inline-flex; align-items: center; gap: 8px;
//           background: var(--ink); color: #fff; padding: 13px 22px; font-size: 13.5px; font-weight: 600; border: none;
//           transition: background .15s;
//         }
//         .btn-primary:hover { background: var(--primary-deep); }
//         .btn-ghost {
//           display: inline-flex; align-items: center; gap: 8px;
//           background: transparent; color: var(--ink); padding: 13px 22px; font-size: 13.5px; font-weight: 600;
//           border: 1px solid var(--ink);
//         }
//         .hero-panel {
//           margin-top: 56px; border: 1px solid var(--line-strong); background: var(--surface);
//           position: relative; padding: 28px; box-shadow: 0 2px 14px rgba(20,23,31,0.06);
//           width: 100%; text-align: left;
//         }
//         .hero-panel-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 24px; }
//         @media (min-width: 720px) { .hero-panel-grid { grid-template-columns: repeat(4,1fr); } }
//         .hero-stat .mono { font-size: 10px; color: var(--ink-faint); display:block; margin-bottom: 6px; }
//         .hero-stat .val { font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; color: var(--primary-deep); }
//         .hero-stat .lbl { font-size: 12px; color: var(--ink-soft); margin-top: 2px; }

//         /* ---------- SHEET (section) shell ---------- */
//         .sheet {
//           max-width: 1200px; margin: 32px auto; position: relative;
//           border: 1px solid var(--line-strong); background: var(--surface);
//           box-shadow: 0 2px 18px rgba(20,23,31,0.06);
//         }
//         .sheet-inner { padding: 36px 24px 48px 30px; }
//         @media (min-width: 720px) { .sheet-inner { padding: 48px 56px 64px 62px; } }

//         /* discipline color tab — like a binder index tab on a drawing set */
//         .disc-tab {
//           position: absolute; left: -1px; top: 28px; bottom: 28px; width: 4px;
//           background: var(--local, var(--primary)); z-index: 3;
//         }
//         @media (min-width: 720px) { .disc-tab { top: 40px; bottom: 40px; } }

//         /* animated tracing border, colored per section */
//         .trace-border { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; overflow: visible; }
//         .trace-border rect {
//           fill: none;
//           stroke: var(--local, var(--primary));
//           stroke-width: 1.5;
//           stroke-dasharray: 10 9;
//           opacity: 0.55;
//           animation: trace 26s linear infinite;
//         }
//         @keyframes trace { to { stroke-dashoffset: -1000; } }

//         .cross { position: absolute; width: 16px; height: 16px; z-index: 2; }
//         .cross::before, .cross::after { content:''; position: absolute; background: var(--local, var(--line-strong)); opacity: 0.8; }
//         .cross::before { width: 100%; height: 1px; top: 50%; }
//         .cross::after { height: 100%; width: 1px; left: 50%; }
//         .cross-tl { top: -8px; left: -8px; }
//         .cross-tr { top: -8px; right: -8px; }
//         .cross-bl { bottom: -8px; left: -8px; }
//         .cross-br { bottom: -8px; right: -8px; }

//         .sheet-header-top { display: flex; justify-content: space-between; font-size: 10px; color: var(--ink-faint); margin-bottom: 20px; }
//         .kicker { display: block; font-size: 11px; color: var(--local, var(--primary)); margin-bottom: 10px; font-weight: 500; }
//         .sheet-title { font-size: clamp(24px, 3.4vw, 34px); font-weight: 700; margin: 0; }
//         .rule { height: 1px; background: linear-gradient(90deg, var(--local, var(--line-strong)) 0%, var(--line) 40%); margin: 24px 0 36px; opacity: 0.6; }

//         /* ---------- ABOUT ---------- */
//         .about-grid { display: grid; gap: 40px; }
//         @media (min-width: 860px) { .about-grid { grid-template-columns: 1.1fr 0.9fr; } }
//         .about-lede { font-size: 20px; line-height: 1.55; color: var(--ink); max-width: 44ch; }
//         .cap-list { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); margin-top: 8px; }
//         .cap-item { background: var(--surface); padding: 16px; display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 500; }
//         .cap-item svg { color: var(--local, var(--primary)); flex-shrink: 0; }

//         /* ---------- SERVICES TABS ---------- */
//         .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px; }
//         .tab-btn {
//           display: flex; align-items: center; gap: 7px; font-size: 12.5px; font-weight: 500;
//           padding: 9px 13px; border: 1px solid var(--line-strong); background: var(--surface); color: var(--ink-soft);
//         }
//         .tab-btn.is-active { background: var(--ink); color: #fff; border-color: var(--ink); }
//         .tab-panel { display: grid; gap: 32px; }
//         @media (min-width: 780px) { .tab-panel { grid-template-columns: 0.9fr 1.1fr; } }
//         .tab-intro-icon {
//           width: 46px; height: 46px; border: 1px solid var(--local, var(--primary)); color: var(--local, var(--primary));
//           display: flex; align-items: center; justify-content: center; margin-bottom: 18px;
//         }
//         .tab-intro h3 { font-size: 24px; margin: 0 0 10px; }
//         .tab-intro p { color: var(--ink-soft); font-size: 14.5px; line-height: 1.6; margin: 0 0 18px; max-width: 40ch; }
//         .fit-line { font-size: 12px; color: var(--ink-faint); border-top: 1px solid var(--line); padding-top: 14px; }
//         .fit-line b { color: var(--ink-soft); font-weight: 600; }
//         .item-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px,1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); align-content: start; }
//         .item-cell { background: var(--surface); padding: 13px 14px; font-size: 13px; display: flex; align-items: center; gap: 9px; }
//         .item-cell .dot { width: 5px; height: 5px; background: var(--local, var(--accent)); flex-shrink: 0; }

//         /* ---------- PRODUCTS ---------- */
//         .product-grid { display: grid; gap: 1px; background: var(--line); border: 1px solid var(--line); }
//         @media (min-width: 720px) { .product-grid { grid-template-columns: repeat(2,1fr); } }
//         .product-card { background: var(--surface); padding: 28px; }
//         .product-icon { width: 40px; height: 40px; border: 1px solid var(--ink); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; color: var(--local, var(--primary)); }
//         .product-card h3 { font-size: 19px; margin: 0 0 4px; }
//         .product-tag { font-size: 12.5px; color: var(--ink-faint); margin-bottom: 16px; }
//         .product-items { display: flex; flex-wrap: wrap; gap: 7px; }
//         .product-chip { font-size: 11.5px; color: var(--ink-soft); border: 1px solid var(--line-strong); padding: 4px 9px; }

//         /* ---------- PROCESS ---------- */
//         .process-row { display: grid; gap: 0; border-top: 1px solid var(--line-strong); }
//         .process-step { display: grid; grid-template-columns: 56px 1fr; gap: 18px; padding: 20px 0; border-bottom: 1px solid var(--line); align-items: start; }
//         .process-step .mono { color: var(--local, var(--primary)); font-size: 13px; padding-top: 3px; }
//         .process-step h4 { font-size: 16px; margin: 0 0 4px; }
//         .process-step p { font-size: 13.5px; color: var(--ink-soft); margin: 0; max-width: 60ch; }

//         /* ---------- INDUSTRIES ---------- */
//         .industry-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
//         @media (min-width: 720px) { .industry-grid { grid-template-columns: repeat(4,1fr); } }
//         .industry-card { background: var(--surface); padding: 22px 18px; }
//         .industry-card svg { color: var(--local, var(--primary)); margin-bottom: 12px; }
//         .industry-card h4 { font-size: 14.5px; margin: 0 0 6px; }
//         .industry-card p { font-size: 11.5px; color: var(--ink-faint); margin: 0; line-height: 1.5; }

//         /* ---------- INTEGRATIONS ---------- */
//         .integration-row { display: flex; flex-wrap: wrap; gap: 10px; }
//         .integration-chip { display: flex; align-items: center; gap: 8px; font-size: 13px; padding: 10px 15px; border: 1px solid var(--line-strong); background: var(--surface); }
//         .integration-chip svg { color: var(--local, var(--accent)); }

//         /* ---------- AI SECTION ---------- */
//         .ai-flow { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 12.5px; margin: 14px 0 20px; }
//         .flow-node { border: 1px solid var(--local, var(--accent)); color: var(--local, var(--accent)); padding: 7px 12px; background: rgba(154,46,114,0.06); }
//         .flow-arrow { color: var(--ink-faint); }
//         .ai-grid { display: grid; gap: 1px; background: var(--line); border: 1px solid var(--line); margin-top: 8px; }
//         @media (min-width: 780px) { .ai-grid { grid-template-columns: repeat(3,1fr); } }
//         .ai-card { background: var(--surface); padding: 24px; }
//         .ai-card svg { color: var(--local, var(--accent)); margin-bottom: 12px; }
//         .ai-card h4 { font-size: 15.5px; margin: 0 0 10px; }
//         .ai-example { font-size: 12.5px; color: var(--ink-soft); font-style: italic; border-left: 2px solid var(--local, var(--accent)); padding-left: 10px; margin-top: 10px; line-height: 1.5; }

//         /* ---------- DEPLOYMENT ---------- */
//         .deploy-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
//         @media (min-width: 720px) { .deploy-grid { grid-template-columns: repeat(4,1fr); } }
//         .deploy-card { background: var(--surface); padding: 24px 18px; text-align: left; }
//         .deploy-card svg { color: var(--local, var(--primary)); margin-bottom: 14px; }
//         .deploy-card h4 { font-size: 15px; margin: 0 0 6px; }
//         .deploy-card p { font-size: 12.5px; color: var(--ink-soft); margin: 0; line-height: 1.5; }

//         /* ---------- WHY US ---------- */
//         .why-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
//         @media (min-width: 720px) { .why-grid { grid-template-columns: repeat(3,1fr); } }
//         .why-card { background: var(--surface); padding: 24px; }
//         .why-card svg { color: var(--local, var(--primary)); margin-bottom: 12px; }
//         .why-card h4 { font-size: 15px; margin: 0 0 6px; }
//         .why-card p { font-size: 12.5px; color: var(--ink-soft); margin: 0; line-height: 1.5; }

//         /* ---------- PORTFOLIO ---------- */
//         .project { border: 1px solid var(--line-strong); margin-bottom: 20px; padding: 24px; background: var(--surface); }
//         @media (min-width: 720px) { .project { padding: 32px; } }
//         .project:last-child { margin-bottom: 0; }
//         .project-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; }
//         .project h3 { font-size: 20px; margin: 0; }
//         .project-tech { display: flex; gap: 6px; flex-wrap: wrap; }
//         .tech-chip { font-size: 10.5px; padding: 4px 8px; border: 1px solid var(--line-strong); color: var(--ink-faint); }
//         .project-body { display: grid; gap: 20px; margin-bottom: 18px; }
//         @media (min-width: 780px) { .project-body { grid-template-columns: 1fr 1fr; } }
//         .project-block .mono { font-size: 10px; color: var(--local, var(--primary)); display: block; margin-bottom: 6px; }
//         .project-block p { font-size: 13.5px; color: var(--ink-soft); line-height: 1.6; margin: 0; }
//         .feature-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }
//         .feature-tag { font-size: 11px; background: rgba(54,81,160,0.08); color: var(--primary-deep); padding: 5px 9px; }
//         .project-result { border-top: 1px solid var(--line); padding-top: 16px; font-size: 13.5px; display: flex; gap: 10px; align-items: flex-start; }
//         .project-result svg { color: var(--local, var(--accent)); flex-shrink: 0; margin-top: 2px; }

//         /* ---------- PACKAGES ---------- */
//         .pkg-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
//         @media (min-width: 780px) { .pkg-grid { grid-template-columns: repeat(4,1fr); } }
//         .pkg-card { background: var(--surface); padding: 26px 20px; position: relative; }
//         .pkg-card.featured { background: var(--ink); color: #fff; }
//         .pkg-card.featured .pkg-fit, .pkg-card.featured .pkg-includes { color: rgba(255,255,255,0.7); }
//         .pkg-flag { position: absolute; top: 0; right: 0; background: var(--local, var(--primary)); color: #fff; font-size: 9.5px; padding: 4px 8px; }
//         .pkg-tier { font-family: 'Space Grotesk', sans-serif; font-size: 19px; font-weight: 700; margin-bottom: 16px; }
//         .pkg-fit { font-size: 10px; color: var(--ink-faint); margin-bottom: 4px; }
//         .pkg-includes { font-size: 13px; color: var(--ink-soft); line-height: 1.5; }
//         .pkg-note { text-align: center; font-size: 13px; color: var(--ink-soft); margin-top: 28px; }
//         .pkg-note b { color: var(--ink); }

//         /* ---------- CONTACT ---------- */
//         .contact-sheet { background: var(--ink); color: #fff; border: none; }
//         .contact-inner { padding: 56px 24px; text-align: center; max-width: 760px; margin: 0 auto; }
//         @media (min-width: 720px) { .contact-inner { padding: 80px 24px; } }
//         .contact-inner h2 { font-size: clamp(28px, 5vw, 46px); margin: 0 0 16px; }
//         .contact-inner p { color: rgba(255,255,255,0.65); font-size: 15px; margin: 0 0 32px; }
//         .contact-services { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-bottom: 40px; }
//         .contact-services span { font-size: 11.5px; border: 1px solid rgba(255,255,255,0.25); padding: 6px 11px; color: rgba(255,255,255,0.75); }
//         .contact-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-bottom: 44px; }
//         .kds-root a.btn-on-dark {
//           display: inline-flex; align-items: center; gap: 8px; background: #fff; color: var(--ink);
//           padding: 14px 24px; font-size: 13.5px; font-weight: 600; border: none;
//         }
//         .kds-root a.btn-on-dark-ghost {
//           display: inline-flex; align-items: center; gap: 8px; background: transparent; color: #fff;
//           padding: 14px 24px; font-size: 13.5px; font-weight: 600; border: 1px solid rgba(255,255,255,0.3);
//         }
//         .contact-details { display: flex; flex-wrap: wrap; gap: 28px; justify-content: center; border-top: 1px solid rgba(255,255,255,0.15); padding-top: 28px; }
//         .contact-detail { display: flex; align-items: center; gap: 8px; font-size: 13px; color: rgba(255,255,255,0.8); }

//         .footer { text-align: center; padding: 28px 24px 44px; font-size: 11px; color: var(--ink-faint); }

//         .fadein { animation: fadein .6s ease both; }
//         @keyframes fadein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
//       `}</style>

//       {/* NAV */}
//       <div className="topnav">
//         <div className="topnav-inner">
//           <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); scrollTo("about"); }}>
//             <div className="brand-mark">D</div>
//             <div>
//               <div className="brand-name">Dhruvin Digital Systems</div>
//               <div className="brand-sub mono">SOFTWARE · CRM · ERP · AI · AUTOMATION</div>
//             </div>
//           </a>
//           <nav className="nav-links">
//             {SHEETS.slice(0, -1).map((s) => (
//               <a key={s.id} className={`nav-link ${active === s.id ? "is-active" : ""}`} href={`#${s.id}`}
//                  onClick={(e) => { e.preventDefault(); scrollTo(s.id); }}>{s.label}</a>
//             ))}
//           </nav>
//           <button className="nav-cta" onClick={() => scrollTo("contact")}>
//             Talk to us <ArrowRight size={14} />
//           </button>
//           <button className="nav-burger" onClick={() => setNavOpen((v) => !v)} aria-label="Menu">
//             {navOpen ? <X size={18} /> : <Menu size={18} />}
//           </button>
//         </div>
//         {navOpen && (
//           <div className="mobile-menu">
//             {SHEETS.map((s) => (
//               <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); scrollTo(s.id); }}>{s.label}</a>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* HERO / COVER */}
//       <div className="hero" id="top">
//         <span className="hero-eyebrow mono"><Ruler size={12} /> DIGITAL SOLUTIONS PORTFOLIO — SHEET 01/13</span>
//         <h1>Software built the way your business actually runs.</h1>
//         <p className="hero-lede">
//           Keystone Digital Systems designs and builds CRM, ERP, AI and automation software for growing
//           businesses — plus purpose-built technology for construction, civil engineering and CAD/BIM workflows.
//         </p>
//         <div className="hero-stack">
//           {["CRM", "ERP", "AI", "Automation", "Construction Tech", "CAD / BIM", "Web & Mobile"].map((t) => (
//             <span key={t} className="stack-chip mono">{t}</span>
//           ))}
//         </div>
//         <div className="hero-actions">
//           <button className="btn-primary" onClick={() => scrollTo("contact")}>Start a project <ArrowRight size={15} /></button>
//           <button className="btn-ghost" onClick={() => scrollTo("services")}>See our services</button>
//         </div>
//         <div className="hero-panel">
//           <div className="hero-panel-grid">
//             <div className="hero-stat"><span className="mono">01</span><div className="val">CRM+ERP</div><div className="lbl">Core systems, unified</div></div>
//             <div className="hero-stat"><span className="mono">02</span><div className="val">AI-Native</div><div className="lbl">Built into daily workflows</div></div>
//             <div className="hero-stat"><span className="mono">03</span><div className="val">CAD/BIM</div><div className="lbl">Drawings as structured data</div></div>
//             <div className="hero-stat"><span className="mono">04</span><div className="val">Cloud + On-Prem</div><div className="lbl">Deployed on your terms</div></div>
//           </div>
//         </div>
//       </div>

//       {/* ABOUT */}
//       <Sheet id="about" n="02" kicker="ABOUT US" title="We design software around your business — not the other way around." accent={THEME.about}>
//         <div className="about-grid">
//           <p className="about-lede">
//             We build business software that helps organizations digitize operations, automate repetitive
//             work, manage data cleanly, and make faster decisions — from first sketch to long-term support.
//           </p>
//           <div className="cap-list">
//             {[
//               ["Software Development", Cog],
//               ["Business Automation", Workflow],
//               ["AI Solutions", Sparkles],
//               ["Enterprise Systems", Building2],
//               ["Cloud Solutions", Cloud],
//               ["Engineering Technology", PenTool],
//             ].map(([label, Icon]) => (
//               <div className="cap-item" key={label}><Icon size={16} /> {label}</div>
//             ))}
//           </div>
//         </div>
//       </Sheet>

//       {/* SERVICES */}
//       <Sheet id="services" n="03" kicker="OUR SOFTWARE SERVICES" title="One partner across CRM, ERP, AI and engineering technology." accent={THEME.services}>
//         <div className="tabs">
//           {SERVICE_TABS.map((t) => (
//             <button key={t.key} className={`tab-btn ${tab === t.key ? "is-active" : ""}`} onClick={() => setTab(t.key)}>
//               <t.icon size={14} /> {t.title}
//             </button>
//           ))}
//         </div>
//         <div className="tab-panel fadein" key={tab}>
//           <div className="tab-intro">
//             <div className="tab-intro-icon"><activeTab.icon size={22} /></div>
//             <h3>{activeTab.title}</h3>
//             <p>{activeTab.sub}</p>
//             <div className="fit-line"><b>Ideal for:</b> {activeTab.fit}</div>
//           </div>
//           <div className="item-grid">
//             {activeTab.items.map((it) => (
//               <div className="item-cell" key={it}><span className="dot" />{it}</div>
//             ))}
//           </div>
//         </div>
//       </Sheet>

//       {/* PRODUCTS */}
//       <Sheet id="products" n="04" kicker="OUR PRODUCTS" title="Not just custom builds — ready platforms you can start on today." accent={THEME.products}>
//         <div className="product-grid">
//           {PRODUCTS.map((p) => (
//             <div className="product-card" key={p.name}>
//               <div className="product-icon"><p.icon size={19} /></div>
//               <h3>{p.name}</h3>
//               <div className="product-tag">{p.tag}</div>
//               <div className="product-items">
//                 {p.items.map((it) => <span className="product-chip" key={it}>{it}</span>)}
//               </div>
//             </div>
//           ))}
//         </div>
//       </Sheet>

//       {/* PROCESS */}
//       <Sheet id="process" n="05" kicker="HOW WE WORK" title="A six-stage process, from first conversation to ongoing support." accent={THEME.process}>
//         <div className="process-row">
//           {PROCESS.map((p) => (
//             <div className="process-step" key={p.n}>
//               <span className="mono">{p.n}</span>
//               <div><h4>{p.title}</h4><p>{p.desc}</p></div>
//             </div>
//           ))}
//         </div>
//       </Sheet>

//       {/* INDUSTRIES */}
//       <Sheet id="industries" n="06" kicker="INDUSTRY SOLUTIONS" title="Built for how each industry actually operates." accent={THEME.industries}>
//         <div className="industry-grid">
//           {INDUSTRIES.map((i) => (
//             <div className="industry-card" key={i.name}>
//               <i.icon size={20} />
//               <h4>{i.name}</h4>
//               <p>{i.desc}</p>
//             </div>
//           ))}
//         </div>
//       </Sheet>

//       {/* INTEGRATIONS */}
//       <Sheet id="integrations" n="07" kicker="INTEGRATION SERVICES" title="We connect to what you already use — we don't ask you to replace it." accent={THEME.integrations}>
//         <div className="integration-row">
//           {INTEGRATIONS.map((i) => (
//             <div className="integration-chip" key={i}><Database size={13} />{i}</div>
//           ))}
//         </div>
//       </Sheet>

//       {/* AI TRANSFORMATION */}
//       <Sheet id="ai" n="08" kicker="AI TRANSFORMATION" title="Turn your existing CRM or ERP into an AI-powered system." accent={THEME.ai}>
//         <div className="ai-flow mono">
//           <span className="flow-node">PDF</span><ArrowRight size={13} className="flow-arrow" />
//           <span className="flow-node">AI</span><ArrowRight size={13} className="flow-arrow" />
//           <span className="flow-node">Extracted Data</span><ArrowRight size={13} className="flow-arrow" />
//           <span className="flow-node">Database</span>
//         </div>
//         <div className="ai-grid">
//           <div className="ai-card">
//             <FileText size={19} />
//             <h4>AI Document Assistant</h4>
//             <p style={{ fontSize: "12.5px", color: "var(--ink-soft)", margin: 0, lineHeight: 1.5 }}>Upload documents and let AI extract structured, usable data automatically.</p>
//           </div>
//           <div className="ai-card">
//             <Bot size={19} />
//             <h4>AI Business Assistant</h4>
//             <div className="ai-example">"Which customers haven't purchased in the last 90 days?"</div>
//           </div>
//           <div className="ai-card">
//             <BarChart3 size={19} />
//             <h4>AI Reporting</h4>
//             <div className="ai-example">"Generate this month's management report."</div>
//           </div>
//         </div>
//       </Sheet>

//       {/* DEPLOYMENT */}
//       <Sheet id="deployment" n="09" kicker="DEPLOYMENT OPTIONS" title="Cloud, on-premise, hybrid or SaaS — your call." accent={THEME.deployment}>
//         <div className="deploy-grid">
//           {DEPLOYMENT.map((d) => (
//             <div className="deploy-card" key={d.name}>
//               <d.icon size={20} />
//               <h4>{d.name}</h4>
//               <p>{d.desc}</p>
//             </div>
//           ))}
//         </div>
//       </Sheet>

//       {/* WHY US */}
//       <Sheet id="why" n="10" kicker="WHY CHOOSE US" title="Six reasons companies build long-term with us." accent={THEME.why}>
//         <div className="why-grid">
//           {WHY_US.map((w) => (
//             <div className="why-card" key={w.title}>
//               <w.icon size={19} />
//               <h4>{w.title}</h4>
//               <p>{w.desc}</p>
//             </div>
//           ))}
//         </div>
//       </Sheet>

//       {/* PORTFOLIO */}
//       <Sheet id="portfolio" n="11" kicker="SELECTED PROJECTS" title="A few systems we've shipped, and what changed after." accent={THEME.portfolio}>
//         {PROJECTS.map((p) => (
//           <div className="project" key={p.name}>
//             <div className="project-top">
//               <h3>{p.name}</h3>
//               <div className="project-tech">{p.tech.map((t) => <span className="tech-chip mono" key={t}>{t}</span>)}</div>
//             </div>
//             <div className="project-body">
//               <div className="project-block">
//                 <span className="mono">PROBLEM</span>
//                 <p>{p.problem}</p>
//               </div>
//               <div className="project-block">
//                 <span className="mono">SOLUTION</span>
//                 <p>{p.solution}</p>
//                 <div className="feature-tags">{p.features.map((f) => <span className="feature-tag" key={f}>{f}</span>)}</div>
//               </div>
//             </div>
//             <div className="project-result"><TrendingUp size={16} /><span>{p.result}</span></div>
//           </div>
//         ))}
//       </Sheet>

//       {/* PACKAGES */}
//       <Sheet id="packages" n="12" kicker="SOFTWARE PACKAGES" title="A starting point — every build is scoped to what you actually need." accent={THEME.packages}>
//         <div className="pkg-grid">
//           {PACKAGES.map((p) => (
//             <div className={`pkg-card ${p.featured ? "featured" : ""}`} key={p.tier}>
//               {p.featured && <span className="pkg-flag mono">MOST CHOSEN</span>}
//               <div className="pkg-tier">{p.tier}</div>
//               <div className="pkg-fit mono">SUITABLE FOR</div>
//               <div className="pkg-includes" style={{ marginBottom: 14 }}>{p.fit}</div>
//               <div className="pkg-fit mono">INCLUDES</div>
//               <div className="pkg-includes">{p.includes}</div>
//             </div>
//           ))}
//         </div>
//         <p className="pkg-note">Pricing depends on requirements, users, modules and integrations. <b>Contact us for a proposal scoped to your business.</b></p>
//       </Sheet>

//       {/* CONTACT */}
//       <section id="contact" className="sheet contact-sheet">
//         <Crosshairs />
//         <div className="contact-inner">
//           <span className="mono" style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>SHEET 13 / 13 — LET'S BUILD</span>
//           <h2 style={{ marginTop: 16 }}>Let's build your digital business.</h2>
//           <p>Tell us what you need. We'll design the solution — and scope it around your business, not the other way around.</p>
//           <div className="contact-services">
//             {["CRM", "ERP", "AI", "Automation", "Construction Software", "CAD/BIM", "Web", "Mobile", "Integrations"].map((s) => (
//               <span key={s}>{s}</span>
//             ))}
//           </div>
//           <div className="contact-actions">
//             <a className="btn-on-dark" href="mailto:hello@keystonedigital.com"><Send size={14} /> Email us</a>
//             <a className="btn-on-dark-ghost" href="tel:+10000000000"><Phone size={14} /> Call us</a>
//             <a className="btn-on-dark-ghost" href="https://wa.me/10000000000" target="_blank" rel="noopener noreferrer"><MessageCircle size={14} /> WhatsApp</a>
//           </div>
//           <div className="contact-details">
//             <div className="contact-detail"><Mail size={14} /> hello@keystonedigital.com</div>
//             <div className="contact-detail"><Phone size={14} /> +1 (000) 000-0000</div>
//             <div className="contact-detail"><Globe size={14} /> www.keystonedigital.com</div>
//             <div className="contact-detail"><MapPin size={14} /> Available worldwide</div>
//           </div>
//         </div>
//       </section>

//       <div className="footer mono">© {new Date().getFullYear()} KEYSTONE DIGITAL SYSTEMS — SOFTWARE SOLUTIONS PORTFOLIO</div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import {
  Building2, Cog, Sparkles, HardHat, PenTool, Globe, Smartphone, Workflow,
  Layers, Cloud, Shield, CheckCircle2, ArrowRight, Menu, X, Mail, Phone,
  MessageCircle, Ruler, Compass, FileText, Database,
  TrendingUp, Users, ClipboardList, Truck, GraduationCap, HeartPulse,
  Factory, Briefcase, Server, RefreshCw, BarChart3, Bot,
  GitBranch, Boxes, MapPin, Send
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

/* Discipline color coding — mirrors how real engineering drawing sets
   assign a distinct color per discipline (civil, structural, MEP...).
   Each section below "owns" one of these the way a sheet index would. */
const THEME = {
  about:        "#1E3FA6", // blueprint blue
  services:     "#6A3FA0", // violet
  products:     "#B8842A", // drafting gold
  process:      "#0E8F82", // teal
  industries:   "#B0442F", // brick red
  integrations: "#1C7FA6", // cyan
  ai:           "#9A2E72", // plum
  deployment:   "#3F7D4A", // green
  why:          "#C1652E", // amber-orange
  portfolio:    "#3651A0", // indigo
  packages:     "#8A6A2F", // bronze
  contact:      "#0B0E14", // ink
};

const SHEETS = [
  { id: "about", n: "02", label: "About" },
  { id: "services", n: "03", label: "Services" },
  { id: "products", n: "04", label: "Products" },
  { id: "process", n: "05", label: "How We Work" },
  { id: "industries", n: "06", label: "Industries" },
  { id: "integrations", n: "07", label: "Integrations" },
  { id: "ai", n: "08", label: "AI Transformation" },
  { id: "deployment", n: "09", label: "Deployment" },
  { id: "why", n: "10", label: "Why Us" },
  { id: "portfolio", n: "11", label: "Portfolio" },
  { id: "packages", n: "12", label: "Packages" },
  { id: "contact", n: "13", label: "Contact" },
];

const SERVICE_TABS = [
  {
    key: "crm",
    icon: Building2,
    title: "CRM Solutions",
    sub: "For teams that live and die by their pipeline.",
    fit: "Trading, services, agencies, distributors, consultants",
    items: ["Customer management", "Lead management", "Sales pipeline", "Quotations", "Follow-ups", "Customer communication", "Sales reports", "Support desk", "Marketing automation"],
  },
  {
    key: "erp",
    icon: Cog,
    title: "ERP Solutions",
    sub: "One system running finance, stock and people together.",
    fit: "SMEs, manufacturers, distributors, contractors, scaling companies",
    items: ["Finance & accounting", "Purchase", "Sales", "Inventory", "Warehouse", "HR & payroll", "Projects", "Expenses", "Assets", "Approvals & reporting"],
  },
  {
    key: "ai",
    icon: Sparkles,
    title: "AI Solutions",
    sub: "The layer that reads, answers and writes for your team.",
    fit: "Any business sitting on data it doesn't have time to read",
    items: ["AI business assistants", "AI document processing", "AI data analysis", "AI chatbots", "AI report generation", "AI-powered search", "AI workflow automation", "Predictive analytics", "AI inside your CRM/ERP"],
  },
  {
    key: "construction",
    icon: HardHat,
    title: "Construction & Civil Engineering",
    sub: "Purpose-built for sites, not adapted from generic ERP.",
    fit: "Contractors, EPC firms, developers, consultants",
    items: ["Construction ERP", "Project management", "BOQ management", "Estimation", "Daily progress reports", "Billing", "Material & labour management", "Site & contractor management", "Drawing & document management", "Quantity/measurement tracking", "AI construction analysis"],
  },
  {
    key: "cad",
    icon: PenTool,
    title: "CAD / BIM / Engineering",
    sub: "Where drawings become structured, usable data.",
    fit: "Design offices, contractors, engineering consultancies",
    items: ["AutoCAD integration", "Civil 3D integration", "Revit / BIM integration", "Drawing data extraction", "CAD automation", "Quantity extraction", "Engineering document processing", "AI-assisted engineering workflows"],
  },
  {
    key: "web",
    icon: Globe,
    title: "Web Applications",
    sub: "The portals and dashboards your business runs on daily.",
    fit: "Any team that needs a private, purpose-built application",
    items: ["Admin portals", "Customer portals", "Employee portals", "Project portals", "Dashboards", "Booking systems", "Management systems", "Internal tools"],
  },
  {
    key: "mobile",
    icon: Smartphone,
    title: "Mobile Applications",
    sub: "For the people who aren't sitting at a desk.",
    fit: "Field teams, sales reps, site staff, customer-facing teams",
    items: ["Android", "iOS", "Field-worker apps", "Sales apps", "Customer apps", "Construction site apps", "Employee apps"],
  },
  {
    key: "automation",
    icon: Workflow,
    title: "Business Automation",
    sub: "Stop moving the same data between five different apps.",
    fit: "Any process that still runs on Excel, email and habit",
    items: ["Workflow automation", "Approval automation", "Email automation", "Document automation", "Data synchronization", "Report automation", "API integrations"],
  },
];

const PRODUCTS = [
  { icon: Compass, name: "Civil AI", tag: "AI-powered construction platform", items: ["Construction document analysis", "AI assistance", "Project management", "Engineering workflows", "Automated reports", "Drawing / CAD integration"] },
  { icon: ClipboardList, name: "Project Management Portal", tag: "Centralized project system", items: ["Projects & tasks", "Documents", "Team management", "Progress tracking", "Reports", "Dashboard"] },
  { icon: Users, name: "CRM Platform", tag: "Customer & sales management", items: ["Leads", "Customers", "Sales pipeline", "Quotations", "Follow-ups", "Reports"] },
  { icon: Layers, name: "Business ERP", tag: "Integrated enterprise management", items: ["Finance", "HR", "Inventory", "Purchase", "Sales", "Projects", "Reporting"] },
];

const PROCESS = [
  { n: "01", title: "Discover", desc: "We learn how your business actually runs, not how the org chart says it runs." },
  { n: "02", title: "Design", desc: "Workflows and UI/UX get mapped before a line of code is written." },
  { n: "03", title: "Develop", desc: "Your software gets built — in sprints you can see and react to." },
  { n: "04", title: "Integrate", desc: "We connect what you already use instead of asking you to replace it." },
  { n: "05", title: "Deploy", desc: "Cloud, on-premise, or a mix — deployed on your terms." },
  { n: "06", title: "Support", desc: "Maintenance, updates and improvements, on an ongoing basis." },
];

const INDUSTRIES = [
  { icon: HardHat, name: "Construction", desc: "ERP · Project Management · BOQ · DPR · CAD/BIM · Site Management" },
  { icon: Factory, name: "Manufacturing", desc: "ERP · Inventory · Production · Procurement · Quality" },
  { icon: Briefcase, name: "Corporate", desc: "CRM · HR · Finance · Workflow · Document Management" },
  { icon: Truck, name: "Trading & Distribution", desc: "CRM · Inventory · Sales · Purchase · Billing" },
  { icon: HeartPulse, name: "Healthcare", desc: "Patient Management · Appointments · Billing · Reports" },
  { icon: GraduationCap, name: "Education", desc: "Student Management · Fees · Attendance · LMS" },
  { icon: Truck, name: "Logistics", desc: "Fleet · Delivery · Tracking · Inventory · Billing" },
  { icon: Briefcase, name: "Professional Services", desc: "CRM · Projects · Timesheets · Billing · Documents" },
];

const INTEGRATIONS = ["Google Workspace", "Microsoft 365", "WhatsApp", "Email", "Payment Gateways", "Accounting Software", "Cloud Storage", "CAD / BIM", "Public APIs", "Existing ERP / CRM"];

const DEPLOYMENT = [
  { icon: Cloud, name: "Cloud", desc: "Access your system from anywhere, on any device." },
  { icon: Server, name: "On-Premise", desc: "Installed and run entirely on your own infrastructure." },
  { icon: RefreshCw, name: "Hybrid", desc: "Cloud and local systems, working together." },
  { icon: Boxes, name: "SaaS", desc: "Simple monthly or yearly subscription, no infrastructure to manage." },
];

const WHY_US = [
  { icon: PenTool, title: "Custom Built", desc: "Software designed around your business — not the other way around." },
  { icon: Sparkles, title: "AI Ready", desc: "Modern AI capability built into everyday workflows, not bolted on." },
  { icon: TrendingUp, title: "Scalable", desc: "Start with what you need now. Expand as the business grows." },
  { icon: GitBranch, title: "Integration Friendly", desc: "Connects to the tools and services you already run on." },
  { icon: Shield, title: "Secure", desc: "Role-based access, authentication and full audit trails." },
  { icon: CheckCircle2, title: "Long-Term Support", desc: "Maintenance and continuous development, long after go-live." },
];

const PROJECTS = [
  {
    name: "SitePulse — Construction ERP",
    problem: "A mid-size contractor tracked BOQs, DPRs and material issues across six spreadsheets that never agreed with each other.",
    solution: "A construction ERP with live site data, BOQ-linked billing, and daily progress capture from the field.",
    tech: ["React", "Node.js", "PostgreSQL", "AI"],
    features: ["BOQ-linked billing", "Daily progress reports", "Material & labour tracking", "Contractor management", "Drawing repository", "Live site dashboard"],
    result: "Billing cycles that took 9 days now close in under 2, with far fewer disputed quantities.",
  },
  {
    name: "Civil AI — Drawing Intelligence",
    problem: "Engineers were spending hours manually extracting quantities and specs from AutoCAD and Revit drawings.",
    solution: "An AI layer that reads CAD/BIM files directly and turns drawings into structured, searchable project data.",
    tech: ["Python", "AI", "Civil 3D API", "Cloud"],
    features: ["Drawing data extraction", "Automated quantity takeoff", "Revit / BIM integration", "AI-assisted review", "Document search"],
    result: "Quantity extraction that took a full day now takes minutes, with a clear audit trail back to the source drawing.",
  },
  {
    name: "Northline CRM + Automation",
    problem: "A distribution company was chasing leads through WhatsApp, email and memory — with no shared pipeline.",
    solution: "A CRM with automated follow-ups, quotation generation and a sales pipeline the whole team can see.",
    tech: ["React", "Python", "PostgreSQL", "API integrations"],
    features: ["Lead & pipeline management", "Automated follow-ups", "Quotation generation", "WhatsApp integration", "Sales reporting"],
    result: "Lead response time dropped from an average of two days to under two hours.",
  },
];

const PACKAGES = [
  { tier: "Starter", fit: "Small businesses", includes: "CRM + basic management", featured: false },
  { tier: "Business", fit: "Growing companies", includes: "CRM + ERP + automation", featured: true },
  { tier: "Enterprise", fit: "Large organizations", includes: "Custom ERP + integrations + AI", featured: false },
  { tier: "Custom", fit: "Special requirements", includes: "Fully customized software", featured: false },
];

/* ------------------------------------------------------------------ */
/* SMALL PRIMITIVES                                                    */
/* ------------------------------------------------------------------ */

function Crosshairs() {
  return (
    <>
      <span className="cross cross-tl" aria-hidden="true" />
      <span className="cross cross-tr" aria-hidden="true" />
      <span className="cross cross-bl" aria-hidden="true" />
      <span className="cross cross-br" aria-hidden="true" />
    </>
  );
}

/* Animated tracing border — a dashed stroke that slowly travels the
   perimeter of the sheet, like a plotter pen re-drawing the border.
   Color is driven by the section's discipline color. */
function TraceBorder() {
  return (
    <svg className="trace-border" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0.75" y="0.75" width="calc(100% - 1.5px)" height="calc(100% - 1.5px)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* DRAWN "IMAGES" — instead of stock photography (which would clash    */
/* with a drafting-set identity built entirely from linework, sheet    */
/* numbers and dimension marks), the visuals are built as blueprint    */
/* drawings: an isometric elevation for the hero, a wiring schematic   */
/* for About, and a site-plan backdrop for Contact.                    */
/* ------------------------------------------------------------------ */

/* Hero side image: an isometric "stack" elevation of the platform,
   drawn like a building section — CRM/ERP/AI/DB as floors, with
   dimension ticks down the side, the way a drafter would elevation a
   structure. */
function HeroIsoStack() {
  return (
    <svg className="iso-stack" viewBox="0 0 380 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="none" stroke="var(--primary)" strokeWidth="1.4">
        {/* dimension line, left */}
        <line x1="34" y1="46" x2="34" y2="360" strokeDasharray="2 4" opacity="0.5" />
        <line x1="28" y1="46" x2="40" y2="46" opacity="0.5" />
        <line x1="28" y1="360" x2="40" y2="360" opacity="0.5" />

        {/* floor plates, front faces */}
        <rect x="70" y="290" width="220" height="70" opacity="0.9" />
        <rect x="70" y="220" width="220" height="70" opacity="0.9" />
        <rect x="70" y="150" width="220" height="70" opacity="0.9" />
        <rect x="70" y="80" width="220" height="70" opacity="0.9" />

        {/* isometric top caps */}
        <path d="M70 80 L110 50 L330 50 L290 80 Z" opacity="0.55" />
        <path d="M70 150 L110 120 L330 120 L290 150 Z" opacity="0.35" />
        <path d="M70 220 L110 190 L330 190 L290 220 Z" opacity="0.35" />
        <path d="M70 290 L110 260 L330 260 L290 290 Z" opacity="0.35" />

        {/* right isometric returns */}
        <path d="M290 80 L330 50 L330 120 L290 150 Z" opacity="0.25" />
        <path d="M290 150 L330 120 L330 190 L290 220 Z" opacity="0.25" />
        <path d="M290 220 L330 190 L330 260 L290 290 Z" opacity="0.25" />
        <path d="M290 290 L330 260 L330 330 L290 360 Z" opacity="0.25" />

        {/* baseplate */}
        <path d="M70 360 L110 330 L330 330 L290 360 Z" opacity="0.5" />

        {/* callout leaders */}
        <line x1="290" y1="115" x2="352" y2="100" opacity="0.6" />
        <line x1="290" y1="185" x2="352" y2="200" opacity="0.6" />
        <line x1="290" y1="255" x2="352" y2="300" opacity="0.6" />
        <circle cx="290" cy="115" r="2.5" fill="var(--primary)" stroke="none" />
        <circle cx="290" cy="185" r="2.5" fill="var(--primary)" stroke="none" />
        <circle cx="290" cy="255" r="2.5" fill="var(--primary)" stroke="none" />
      </g>
      <g fontFamily="'IBM Plex Mono', monospace" fontSize="10.5" fill="var(--ink-soft)" letterSpacing="0.04em">
        <text x="90" y="72">AI LAYER</text>
        <text x="90" y="142">ERP CORE</text>
        <text x="90" y="212">CRM LAYER</text>
        <text x="90" y="282">DATA / CLOUD</text>
        <text x="356" y="103">01</text>
        <text x="356" y="203">02</text>
        <text x="356" y="303">03</text>
      </g>
    </svg>
  );
}

/* About side image: a wiring schematic showing the business as a hub
   connected to each system — the way an electrical or network drawing
   would show a load center feeding branch circuits. */
function SystemsSchematic() {
  const nodes = [
    { x: 60, y: 50, label: "CRM" },
    { x: 300, y: 50, label: "ERP" },
    { x: 60, y: 260, label: "AI" },
    { x: 300, y: 260, label: "DATA" },
  ];
  return (
    <svg className="systems-schem" viewBox="0 0 360 310" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g stroke="var(--primary)" strokeWidth="1.3" fill="none" opacity="0.85">
        {nodes.map((n) => (
          <path key={n.label} d={`M180 155 L${n.x} ${n.y}`} strokeDasharray={n.x < 180 ? "0" : "0"} />
        ))}
        <circle cx="180" cy="155" r="26" />
        <circle cx="180" cy="155" r="3" fill="var(--primary)" stroke="none" />
      </g>
      {nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.x - 34} y={n.y - 16} width="68" height="32" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.3" opacity="0.9" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="11" fill="var(--ink)" letterSpacing="0.04em">{n.label}</text>
        </g>
      ))}
      <text x="180" y="150" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="var(--ink-soft)">YOUR</text>
      <text x="180" y="162" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="9" fill="var(--ink-soft)">BUSINESS</text>
    </svg>
  );
}

/* Contact backdrop: a faint site-plan — a plotted boundary line with
   coordinate ticks — sitting behind the CTA copy the way a surveyor's
   plan sits under a project title block. */
function SitePlanBackdrop() {
  return (
    <svg className="site-plan-bg" viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1">
        <polygon points="120,420 120,140 360,60 700,110 780,320 520,440" />
        <polygon points="200,380 200,190 380,130 620,165 670,300 460,390" opacity="0.6" />
        <line x1="120" y1="420" x2="120" y2="450" />
        <line x1="700" y1="110" x2="730" y2="110" />
        <line x1="780" y1="320" x2="810" y2="320" />
      </g>
      <g fill="rgba(255,255,255,0.22)" fontFamily="'IBM Plex Mono', monospace" fontSize="10">
        <text x="30" y="440">N 21°43'12"</text>
        <text x="735" y="105">E 72°49'08"</text>
        <text x="815" y="324">SCALE 1:200</text>
      </g>
    </svg>
  );
}

function SheetHeader({ n, title, kicker }) {
  return (
    <div className="sheet-header">
      <div className="sheet-header-top">
        <span className="mono sheet-tag">SHEET {n} / 13</span>
        <span className="mono sheet-tag sheet-tag-right">KDS—PORTFOLIO</span>
      </div>
      <div className="sheet-header-main">
        {kicker && <span className="mono kicker">{kicker}</span>}
        <h2 className="sheet-title">{title}</h2>
      </div>
      <div className="rule" />
    </div>
  );
}

function Sheet({ id, n, title, kicker, children, className = "", accent }) {
  return (
    <section id={id} className={`sheet ${className}`} style={{ "--local": accent }}>
      <span className="disc-tab" />
      <TraceBorder />
      <Crosshairs />
      <div className="sheet-inner">
        <SheetHeader n={n} title={title} kicker={kicker} />
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* MAIN COMPONENT                                                      */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const [navOpen, setNavOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [tab, setTab] = useState(SERVICE_TABS[0].key);

  useEffect(() => {
    const ids = ["about", ...SHEETS.map((s) => s.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setNavOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeTab = SERVICE_TABS.find((t) => t.key === tab);

  return (
    <div className="kds-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

        .kds-root {
          --bg: #E4E7ED;
          --surface: #F7F8FA;
          --ink: #14171F;
          --ink-soft: #4B5566;
          --ink-faint: #7C8598;
          --line: #CBD2DE;
          --line-strong: #A8B2C4;
          --primary: #1E3FA6;
          --primary-deep: #12296E;
          --accent: #0E8F82;
          font-family: 'Inter', sans-serif;
          background: var(--bg);
          color: var(--ink);
          position: relative;
          background-image:
            linear-gradient(rgba(90,102,130,0.10) 1px, transparent 1px),
            linear-gradient(90deg, rgba(90,102,130,0.10) 1px, transparent 1px);
          background-size: 40px 40px;
          background-position: -1px -1px;
        }
        .kds-root * { box-sizing: border-box; }
        .mono { font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.04em; }
        h1, h2, h3, .display { font-family: 'Space Grotesk', sans-serif; letter-spacing: -0.01em; }
        .kds-root a { color: inherit; text-decoration: none; }
        .kds-root button { font-family: inherit; cursor: pointer; }

        @media (prefers-reduced-motion: reduce) {
          .trace-border rect { animation: none !important; }
        }

        /* ---------- NAV ---------- */
        .topnav {
          position: sticky; top: 0; z-index: 40;
          background: rgba(228,231,237,0.92);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--line-strong);
        }
        .topnav-inner {
          max-width: 1280px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px;
          padding: 14px 24px;
        }
        .brand { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
        .brand-mark {
          width: 30px; height: 30px; border: 1.5px solid var(--ink);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 13px;
          position: relative; background: var(--surface);
        }
        .brand-mark::before, .brand-mark::after {
          content: ''; position: absolute; background: var(--primary);
        }
        .brand-mark::before { width: 6px; height: 1.5px; top: -1.5px; left: -1.5px; }
        .brand-mark::after { width: 1.5px; height: 6px; top: -1.5px; left: -1.5px; }
        .brand-name { font-weight: 600; font-size: 15px; white-space: nowrap; }
        .brand-sub { font-size: 10px; color: var(--ink-faint); white-space: nowrap; }
        .nav-links { display: none; gap: 2px; align-items: center; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
        .nav-links::-webkit-scrollbar { display: none; }
        .nav-link {
          font-size: 12px; font-weight: 500; color: var(--ink-soft);
          padding: 7px 9px; border-radius: 2px; transition: color .15s, background .15s;
          white-space: nowrap; flex-shrink: 0;
        }
        .nav-link:hover { color: var(--ink); background: rgba(30,63,166,0.08); }
        .nav-link.is-active { color: var(--primary); }
        .nav-cta {
          display: none; align-items: center; gap: 6px;
          background: var(--ink); color: #fff; font-size: 12.5px; font-weight: 600;
          padding: 9px 14px; border: none; white-space: nowrap; flex-shrink: 0;
        }
        .nav-burger { display: flex; background: none; border: 1px solid var(--line-strong); padding: 8px; }
        @media (min-width: 960px) {
          .nav-links { display: flex; }
          .nav-cta { display: inline-flex; }
          .nav-burger { display: none; }
        }
        .mobile-menu {
          border-bottom: 1px solid var(--line-strong); background: var(--surface);
          padding: 8px 24px 16px;
        }
        .mobile-menu a { display: block; padding: 10px 4px; font-size: 14px; border-bottom: 1px solid var(--line); }

        /* ---------- HERO ---------- */
        .hero { max-width: 1200px; margin: 0 auto; padding: 64px 24px 40px; position: relative; }
        .hero-top { display: flex; flex-direction: column; align-items: center; text-align: center; }
        @media (min-width: 980px) {
          .hero-top { flex-direction: row; align-items: center; text-align: left; gap: 48px; }
          .hero-content { flex: 1 1 52%; }
          .hero-visual { flex: 1 1 42%; }
        }
        .hero-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 11px; color: var(--primary); border: 1px solid var(--primary);
          padding: 5px 10px; margin-bottom: 24px; background: rgba(30,63,166,0.06);
        }
        .hero h1 {
          font-size: clamp(34px, 6vw, 68px); font-weight: 700; line-height: 1.02;
          max-width: 16ch; margin: 0 auto 20px;
        }
        .hero-lede { font-size: 17px; color: var(--ink-soft); max-width: 52ch; line-height: 1.6; margin: 0 auto 32px; }
        .hero-stack { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 40px; justify-content: center; }
        .stack-chip {
          font-size: 12px; padding: 7px 12px; border: 1px solid var(--line-strong);
          background: var(--surface); color: var(--ink-soft);
        }
        .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
        @media (min-width: 980px) {
          .hero h1 { margin: 0 0 20px; }
          .hero-lede { margin: 0 0 32px; }
          .hero-stack { justify-content: flex-start; }
          .hero-actions { justify-content: flex-start; }
        }

        /* hero side image — blueprint elevation drawing */
        .hero-visual {
          position: relative; margin-top: 40px; width: 100%; max-width: 380px;
          border: 1px solid var(--line-strong); background: var(--surface);
          padding: 22px 18px 10px; box-shadow: 0 2px 14px rgba(20,23,31,0.06);
        }
        @media (min-width: 980px) { .hero-visual { margin-top: 0; } }
        .hero-visual-tag { display: block; font-size: 10px; color: var(--ink-faint); margin-bottom: 10px; }
        .iso-stack { width: 100%; height: auto; display: block; }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--ink); color: #fff; padding: 13px 22px; font-size: 13.5px; font-weight: 600; border: none;
          transition: background .15s;
        }
        .btn-primary:hover { background: var(--primary-deep); }
        .btn-ghost {
          display: inline-flex; align-items: center; gap: 8px;
          background: transparent; color: var(--ink); padding: 13px 22px; font-size: 13.5px; font-weight: 600;
          border: 1px solid var(--ink);
        }
        .hero-panel {
          margin-top: 56px; border: 1px solid var(--line-strong); background: var(--surface);
          position: relative; padding: 28px; box-shadow: 0 2px 14px rgba(20,23,31,0.06);
          width: 100%; text-align: left;
        }
        .hero-panel-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 24px; }
        @media (min-width: 720px) { .hero-panel-grid { grid-template-columns: repeat(4,1fr); } }
        .hero-stat .mono { font-size: 10px; color: var(--ink-faint); display:block; margin-bottom: 6px; }
        .hero-stat .val { font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; color: var(--primary-deep); }
        .hero-stat .lbl { font-size: 12px; color: var(--ink-soft); margin-top: 2px; }

        /* ---------- SHEET (section) shell ---------- */
        .sheet {
          max-width: 1200px; margin: 32px auto; position: relative;
          border: 1px solid var(--line-strong); background: var(--surface);
          box-shadow: 0 2px 18px rgba(20,23,31,0.06);
        }
        .sheet-inner { padding: 36px 24px 48px 30px; }
        @media (min-width: 720px) { .sheet-inner { padding: 48px 56px 64px 62px; } }

        /* discipline color tab — like a binder index tab on a drawing set */
        .disc-tab {
          position: absolute; left: -1px; top: 28px; bottom: 28px; width: 4px;
          background: var(--local, var(--primary)); z-index: 3;
        }
        @media (min-width: 720px) { .disc-tab { top: 40px; bottom: 40px; } }

        /* animated tracing border, colored per section */
        .trace-border { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; overflow: visible; }
        .trace-border rect {
          fill: none;
          stroke: var(--local, var(--primary));
          stroke-width: 1.5;
          stroke-dasharray: 10 9;
          opacity: 0.55;
          animation: trace 26s linear infinite;
        }
        @keyframes trace { to { stroke-dashoffset: -1000; } }

        .cross { position: absolute; width: 16px; height: 16px; z-index: 2; }
        .cross::before, .cross::after { content:''; position: absolute; background: var(--local, var(--line-strong)); opacity: 0.8; }
        .cross::before { width: 100%; height: 1px; top: 50%; }
        .cross::after { height: 100%; width: 1px; left: 50%; }
        .cross-tl { top: -8px; left: -8px; }
        .cross-tr { top: -8px; right: -8px; }
        .cross-bl { bottom: -8px; left: -8px; }
        .cross-br { bottom: -8px; right: -8px; }

        .sheet-header-top { display: flex; justify-content: space-between; font-size: 10px; color: var(--ink-faint); margin-bottom: 20px; }
        .kicker { display: block; font-size: 11px; color: var(--local, var(--primary)); margin-bottom: 10px; font-weight: 500; }
        .sheet-title { font-size: clamp(24px, 3.4vw, 34px); font-weight: 700; margin: 0; }
        .rule { height: 1px; background: linear-gradient(90deg, var(--local, var(--line-strong)) 0%, var(--line) 40%); margin: 24px 0 36px; opacity: 0.6; }

        /* ---------- ABOUT ---------- */
        .about-grid { display: grid; gap: 40px; }
        @media (min-width: 860px) { .about-grid { grid-template-columns: 1.1fr 0.9fr; } }
        .about-lede { font-size: 20px; line-height: 1.55; color: var(--ink); max-width: 44ch; }
        .cap-list { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); margin-top: 8px; }
        .cap-item { background: var(--surface); padding: 16px; display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 500; }
        .cap-item svg { color: var(--local, var(--primary)); flex-shrink: 0; }

        /* about side image — systems schematic */
        .about-visual {
          border: 1px solid var(--line-strong); background: var(--bg);
          padding: 18px; display: flex; flex-direction: column;
        }
        .systems-schem { width: 100%; height: auto; margin-top: 4px; }

        /* ---------- SERVICES TABS ---------- */
        .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px; }
        .tab-btn {
          display: flex; align-items: center; gap: 7px; font-size: 12.5px; font-weight: 500;
          padding: 9px 13px; border: 1px solid var(--line-strong); background: var(--surface); color: var(--ink-soft);
        }
        .tab-btn.is-active { background: var(--ink); color: #fff; border-color: var(--ink); }
        .tab-panel { display: grid; gap: 32px; }
        @media (min-width: 780px) { .tab-panel { grid-template-columns: 0.9fr 1.1fr; } }
        .tab-intro-icon {
          width: 46px; height: 46px; border: 1px solid var(--local, var(--primary)); color: var(--local, var(--primary));
          display: flex; align-items: center; justify-content: center; margin-bottom: 18px;
        }
        .tab-intro h3 { font-size: 24px; margin: 0 0 10px; }
        .tab-intro p { color: var(--ink-soft); font-size: 14.5px; line-height: 1.6; margin: 0 0 18px; max-width: 40ch; }
        .fit-line { font-size: 12px; color: var(--ink-faint); border-top: 1px solid var(--line); padding-top: 14px; }
        .fit-line b { color: var(--ink-soft); font-weight: 600; }
        .item-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px,1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); align-content: start; }
        .item-cell { background: var(--surface); padding: 13px 14px; font-size: 13px; display: flex; align-items: center; gap: 9px; }
        .item-cell .dot { width: 5px; height: 5px; background: var(--local, var(--accent)); flex-shrink: 0; }

        /* ---------- PRODUCTS ---------- */
        .product-grid { display: grid; gap: 1px; background: var(--line); border: 1px solid var(--line); }
        @media (min-width: 720px) { .product-grid { grid-template-columns: repeat(2,1fr); } }
        .product-card { background: var(--surface); padding: 28px; }
        .product-icon { width: 40px; height: 40px; border: 1px solid var(--ink); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; color: var(--local, var(--primary)); }
        .product-card h3 { font-size: 19px; margin: 0 0 4px; }
        .product-tag { font-size: 12.5px; color: var(--ink-faint); margin-bottom: 16px; }
        .product-items { display: flex; flex-wrap: wrap; gap: 7px; }
        .product-chip { font-size: 11.5px; color: var(--ink-soft); border: 1px solid var(--line-strong); padding: 4px 9px; }

        /* ---------- PROCESS ---------- */
        .process-row { display: grid; gap: 0; border-top: 1px solid var(--line-strong); }
        .process-step { display: grid; grid-template-columns: 56px 1fr; gap: 18px; padding: 20px 0; border-bottom: 1px solid var(--line); align-items: start; }
        .process-step .mono { color: var(--local, var(--primary)); font-size: 13px; padding-top: 3px; }
        .process-step h4 { font-size: 16px; margin: 0 0 4px; }
        .process-step p { font-size: 13.5px; color: var(--ink-soft); margin: 0; max-width: 60ch; }

        /* ---------- INDUSTRIES ---------- */
        .industry-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
        @media (min-width: 720px) { .industry-grid { grid-template-columns: repeat(4,1fr); } }
        .industry-card { background: var(--surface); padding: 22px 18px; }
        .industry-card svg { color: var(--local, var(--primary)); margin-bottom: 12px; }
        .industry-card h4 { font-size: 14.5px; margin: 0 0 6px; }
        .industry-card p { font-size: 11.5px; color: var(--ink-faint); margin: 0; line-height: 1.5; }

        /* ---------- INTEGRATIONS ---------- */
        .integration-row { display: flex; flex-wrap: wrap; gap: 10px; }
        .integration-chip { display: flex; align-items: center; gap: 8px; font-size: 13px; padding: 10px 15px; border: 1px solid var(--line-strong); background: var(--surface); }
        .integration-chip svg { color: var(--local, var(--accent)); }

        /* ---------- AI SECTION ---------- */
        .ai-flow { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 12.5px; margin: 14px 0 20px; }
        .flow-node { border: 1px solid var(--local, var(--accent)); color: var(--local, var(--accent)); padding: 7px 12px; background: rgba(154,46,114,0.06); }
        .flow-arrow { color: var(--ink-faint); }
        .ai-grid { display: grid; gap: 1px; background: var(--line); border: 1px solid var(--line); margin-top: 8px; }
        @media (min-width: 780px) { .ai-grid { grid-template-columns: repeat(3,1fr); } }
        .ai-card { background: var(--surface); padding: 24px; }
        .ai-card svg { color: var(--local, var(--accent)); margin-bottom: 12px; }
        .ai-card h4 { font-size: 15.5px; margin: 0 0 10px; }
        .ai-example { font-size: 12.5px; color: var(--ink-soft); font-style: italic; border-left: 2px solid var(--local, var(--accent)); padding-left: 10px; margin-top: 10px; line-height: 1.5; }

        /* ---------- DEPLOYMENT ---------- */
        .deploy-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
        @media (min-width: 720px) { .deploy-grid { grid-template-columns: repeat(4,1fr); } }
        .deploy-card { background: var(--surface); padding: 24px 18px; text-align: left; }
        .deploy-card svg { color: var(--local, var(--primary)); margin-bottom: 14px; }
        .deploy-card h4 { font-size: 15px; margin: 0 0 6px; }
        .deploy-card p { font-size: 12.5px; color: var(--ink-soft); margin: 0; line-height: 1.5; }

        /* ---------- WHY US ---------- */
        .why-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
        @media (min-width: 720px) { .why-grid { grid-template-columns: repeat(3,1fr); } }
        .why-card { background: var(--surface); padding: 24px; }
        .why-card svg { color: var(--local, var(--primary)); margin-bottom: 12px; }
        .why-card h4 { font-size: 15px; margin: 0 0 6px; }
        .why-card p { font-size: 12.5px; color: var(--ink-soft); margin: 0; line-height: 1.5; }

        /* ---------- PORTFOLIO ---------- */
        .project { border: 1px solid var(--line-strong); margin-bottom: 20px; padding: 24px; background: var(--surface); }
        @media (min-width: 720px) { .project { padding: 32px; } }
        .project:last-child { margin-bottom: 0; }
        .project-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; }
        .project h3 { font-size: 20px; margin: 0; }
        .project-tech { display: flex; gap: 6px; flex-wrap: wrap; }
        .tech-chip { font-size: 10.5px; padding: 4px 8px; border: 1px solid var(--line-strong); color: var(--ink-faint); }
        .project-body { display: grid; gap: 20px; margin-bottom: 18px; }
        @media (min-width: 780px) { .project-body { grid-template-columns: 1fr 1fr; } }
        .project-block .mono { font-size: 10px; color: var(--local, var(--primary)); display: block; margin-bottom: 6px; }
        .project-block p { font-size: 13.5px; color: var(--ink-soft); line-height: 1.6; margin: 0; }
        .feature-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 14px; }
        .feature-tag { font-size: 11px; background: rgba(54,81,160,0.08); color: var(--primary-deep); padding: 5px 9px; }
        .project-result { border-top: 1px solid var(--line); padding-top: 16px; font-size: 13.5px; display: flex; gap: 10px; align-items: flex-start; }
        .project-result svg { color: var(--local, var(--accent)); flex-shrink: 0; margin-top: 2px; }

        /* ---------- PACKAGES ---------- */
        .pkg-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
        @media (min-width: 780px) { .pkg-grid { grid-template-columns: repeat(4,1fr); } }
        .pkg-card { background: var(--surface); padding: 26px 20px; position: relative; }
        .pkg-card.featured { background: var(--ink); color: #fff; }
        .pkg-card.featured .pkg-fit, .pkg-card.featured .pkg-includes { color: rgba(255,255,255,0.7); }
        .pkg-flag { position: absolute; top: 0; right: 0; background: var(--local, var(--primary)); color: #fff; font-size: 9.5px; padding: 4px 8px; }
        .pkg-tier { font-family: 'Space Grotesk', sans-serif; font-size: 19px; font-weight: 700; margin-bottom: 16px; }
        .pkg-fit { font-size: 10px; color: var(--ink-faint); margin-bottom: 4px; }
        .pkg-includes { font-size: 13px; color: var(--ink-soft); line-height: 1.5; }
        .pkg-note { text-align: center; font-size: 13px; color: var(--ink-soft); margin-top: 28px; }
        .pkg-note b { color: var(--ink); }

        /* ---------- CONTACT ---------- */
        .contact-sheet { background: var(--ink); color: #fff; border: none; overflow: hidden; }
        .site-plan-bg { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; }
        .contact-inner { position: relative; z-index: 1; padding: 56px 24px; text-align: center; max-width: 760px; margin: 0 auto; }
        @media (min-width: 720px) { .contact-inner { padding: 80px 24px; } }
        .contact-inner h2 { font-size: clamp(28px, 5vw, 46px); margin: 0 0 16px; }
        .contact-inner p { color: rgba(255,255,255,0.65); font-size: 15px; margin: 0 0 32px; }
        .contact-services { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-bottom: 40px; }
        .contact-services span { font-size: 11.5px; border: 1px solid rgba(255,255,255,0.25); padding: 6px 11px; color: rgba(255,255,255,0.75); }
        .contact-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin-bottom: 44px; }
        .kds-root a.btn-on-dark {
          display: inline-flex; align-items: center; gap: 8px; background: #fff; color: var(--ink);
          padding: 14px 24px; font-size: 13.5px; font-weight: 600; border: none;
        }
        .kds-root a.btn-on-dark-ghost {
          display: inline-flex; align-items: center; gap: 8px; background: transparent; color: #fff;
          padding: 14px 24px; font-size: 13.5px; font-weight: 600; border: 1px solid rgba(255,255,255,0.3);
        }
        .contact-details { display: flex; flex-wrap: wrap; gap: 28px; justify-content: center; border-top: 1px solid rgba(255,255,255,0.15); padding-top: 28px; }
        .contact-detail { display: flex; align-items: center; gap: 8px; font-size: 13px; color: rgba(255,255,255,0.8); }

        .footer { text-align: center; padding: 28px 24px 44px; font-size: 11px; color: var(--ink-faint); }

        .fadein { animation: fadein .6s ease both; }
        @keyframes fadein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* NAV */}
      <div className="topnav">
        <div className="topnav-inner">
          <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); scrollTo("about"); }}>
            <div className="brand-mark">D</div>
            <div>
              <div className="brand-name">Dhruvin Digital Systems</div>
              <div className="brand-sub mono">SOFTWARE · CRM · ERP · AI · AUTOMATION</div>
            </div>
          </a>
          <nav className="nav-links">
            {SHEETS.slice(0, -1).map((s) => (
              <a key={s.id} className={`nav-link ${active === s.id ? "is-active" : ""}`} href={`#${s.id}`}
                 onClick={(e) => { e.preventDefault(); scrollTo(s.id); }}>{s.label}</a>
            ))}
          </nav>
          <button className="nav-cta" onClick={() => scrollTo("contact")}>
            Talk to us <ArrowRight size={14} />
          </button>
          <button className="nav-burger" onClick={() => setNavOpen((v) => !v)} aria-label="Menu">
            {navOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {navOpen && (
          <div className="mobile-menu">
            {SHEETS.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={(e) => { e.preventDefault(); scrollTo(s.id); }}>{s.label}</a>
            ))}
          </div>
        )}
      </div>

      {/* HERO / COVER */}
      <div className="hero" id="top">
        <div className="hero-top">
          <div className="hero-content">
            <span className="hero-eyebrow mono"><Ruler size={12} /> DIGITAL SOLUTIONS PORTFOLIO — SHEET 01/13</span>
            <h1>Software built the way your business actually runs.</h1>
            <p className="hero-lede">
              Keystone Digital Systems designs and builds CRM, ERP, AI and automation software for growing
              businesses — plus purpose-built technology for construction, civil engineering and CAD/BIM workflows.
            </p>
            <div className="hero-stack">
              {["CRM", "ERP", "AI", "Automation", "Construction Tech", "CAD / BIM", "Web & Mobile"].map((t) => (
                <span key={t} className="stack-chip mono">{t}</span>
              ))}
            </div>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => scrollTo("contact")}>Start a project <ArrowRight size={15} /></button>
              <button className="btn-ghost" onClick={() => scrollTo("services")}>See our services</button>
            </div>
          </div>
          <div className="hero-visual">
            <span className="mono hero-visual-tag">FIG. 01 — SYSTEM ELEVATION</span>
            <HeroIsoStack />
          </div>
        </div>
        <div className="hero-panel">
          <div className="hero-panel-grid">
            <div className="hero-stat"><span className="mono">01</span><div className="val">CRM+ERP</div><div className="lbl">Core systems, unified</div></div>
            <div className="hero-stat"><span className="mono">02</span><div className="val">AI-Native</div><div className="lbl">Built into daily workflows</div></div>
            <div className="hero-stat"><span className="mono">03</span><div className="val">CAD/BIM</div><div className="lbl">Drawings as structured data</div></div>
            <div className="hero-stat"><span className="mono">04</span><div className="val">Cloud + On-Prem</div><div className="lbl">Deployed on your terms</div></div>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <Sheet id="about" n="02" kicker="ABOUT US" title="We design software around your business — not the other way around." accent={THEME.about}>
        <div className="about-grid">
          <div>
            <p className="about-lede">
              We build business software that helps organizations digitize operations, automate repetitive
              work, manage data cleanly, and make faster decisions — from first sketch to long-term support.
            </p>
            <div className="cap-list">
              {[
                ["Software Development", Cog],
                ["Business Automation", Workflow],
                ["AI Solutions", Sparkles],
                ["Enterprise Systems", Building2],
                ["Cloud Solutions", Cloud],
                ["Engineering Technology", PenTool],
              ].map(([label, Icon]) => (
                <div className="cap-item" key={label}><Icon size={16} /> {label}</div>
              ))}
            </div>
          </div>
          <div className="about-visual">
            <span className="mono hero-visual-tag">FIG. 02 — SYSTEM CONNECTIONS</span>
            <SystemsSchematic />
          </div>
        </div>
      </Sheet>

      {/* SERVICES */}
      <Sheet id="services" n="03" kicker="OUR SOFTWARE SERVICES" title="One partner across CRM, ERP, AI and engineering technology." accent={THEME.services}>
        <div className="tabs">
          {SERVICE_TABS.map((t) => (
            <button key={t.key} className={`tab-btn ${tab === t.key ? "is-active" : ""}`} onClick={() => setTab(t.key)}>
              <t.icon size={14} /> {t.title}
            </button>
          ))}
        </div>
        <div className="tab-panel fadein" key={tab}>
          <div className="tab-intro">
            <div className="tab-intro-icon"><activeTab.icon size={22} /></div>
            <h3>{activeTab.title}</h3>
            <p>{activeTab.sub}</p>
            <div className="fit-line"><b>Ideal for:</b> {activeTab.fit}</div>
          </div>
          <div className="item-grid">
            {activeTab.items.map((it) => (
              <div className="item-cell" key={it}><span className="dot" />{it}</div>
            ))}
          </div>
        </div>
      </Sheet>

      {/* PRODUCTS */}
      <Sheet id="products" n="04" kicker="OUR PRODUCTS" title="Not just custom builds — ready platforms you can start on today." accent={THEME.products}>
        <div className="product-grid">
          {PRODUCTS.map((p) => (
            <div className="product-card" key={p.name}>
              <div className="product-icon"><p.icon size={19} /></div>
              <h3>{p.name}</h3>
              <div className="product-tag">{p.tag}</div>
              <div className="product-items">
                {p.items.map((it) => <span className="product-chip" key={it}>{it}</span>)}
              </div>
            </div>
          ))}
        </div>
      </Sheet>

      {/* PROCESS */}
      <Sheet id="process" n="05" kicker="HOW WE WORK" title="A six-stage process, from first conversation to ongoing support." accent={THEME.process}>
        <div className="process-row">
          {PROCESS.map((p) => (
            <div className="process-step" key={p.n}>
              <span className="mono">{p.n}</span>
              <div><h4>{p.title}</h4><p>{p.desc}</p></div>
            </div>
          ))}
        </div>
      </Sheet>

      {/* INDUSTRIES */}
      <Sheet id="industries" n="06" kicker="INDUSTRY SOLUTIONS" title="Built for how each industry actually operates." accent={THEME.industries}>
        <div className="industry-grid">
          {INDUSTRIES.map((i) => (
            <div className="industry-card" key={i.name}>
              <i.icon size={20} />
              <h4>{i.name}</h4>
              <p>{i.desc}</p>
            </div>
          ))}
        </div>
      </Sheet>

      {/* INTEGRATIONS */}
      <Sheet id="integrations" n="07" kicker="INTEGRATION SERVICES" title="We connect to what you already use — we don't ask you to replace it." accent={THEME.integrations}>
        <div className="integration-row">
          {INTEGRATIONS.map((i) => (
            <div className="integration-chip" key={i}><Database size={13} />{i}</div>
          ))}
        </div>
      </Sheet>

      {/* AI TRANSFORMATION */}
      <Sheet id="ai" n="08" kicker="AI TRANSFORMATION" title="Turn your existing CRM or ERP into an AI-powered system." accent={THEME.ai}>
        <div className="ai-flow mono">
          <span className="flow-node">PDF</span><ArrowRight size={13} className="flow-arrow" />
          <span className="flow-node">AI</span><ArrowRight size={13} className="flow-arrow" />
          <span className="flow-node">Extracted Data</span><ArrowRight size={13} className="flow-arrow" />
          <span className="flow-node">Database</span>
        </div>
        <div className="ai-grid">
          <div className="ai-card">
            <FileText size={19} />
            <h4>AI Document Assistant</h4>
            <p style={{ fontSize: "12.5px", color: "var(--ink-soft)", margin: 0, lineHeight: 1.5 }}>Upload documents and let AI extract structured, usable data automatically.</p>
          </div>
          <div className="ai-card">
            <Bot size={19} />
            <h4>AI Business Assistant</h4>
            <div className="ai-example">"Which customers haven't purchased in the last 90 days?"</div>
          </div>
          <div className="ai-card">
            <BarChart3 size={19} />
            <h4>AI Reporting</h4>
            <div className="ai-example">"Generate this month's management report."</div>
          </div>
        </div>
      </Sheet>

      {/* DEPLOYMENT */}
      <Sheet id="deployment" n="09" kicker="DEPLOYMENT OPTIONS" title="Cloud, on-premise, hybrid or SaaS — your call." accent={THEME.deployment}>
        <div className="deploy-grid">
          {DEPLOYMENT.map((d) => (
            <div className="deploy-card" key={d.name}>
              <d.icon size={20} />
              <h4>{d.name}</h4>
              <p>{d.desc}</p>
            </div>
          ))}
        </div>
      </Sheet>

      {/* WHY US */}
      <Sheet id="why" n="10" kicker="WHY CHOOSE US" title="Six reasons companies build long-term with us." accent={THEME.why}>
        <div className="why-grid">
          {WHY_US.map((w) => (
            <div className="why-card" key={w.title}>
              <w.icon size={19} />
              <h4>{w.title}</h4>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </Sheet>

      {/* PORTFOLIO */}
      <Sheet id="portfolio" n="11" kicker="SELECTED PROJECTS" title="A few systems we've shipped, and what changed after." accent={THEME.portfolio}>
        {PROJECTS.map((p) => (
          <div className="project" key={p.name}>
            <div className="project-top">
              <h3>{p.name}</h3>
              <div className="project-tech">{p.tech.map((t) => <span className="tech-chip mono" key={t}>{t}</span>)}</div>
            </div>
            <div className="project-body">
              <div className="project-block">
                <span className="mono">PROBLEM</span>
                <p>{p.problem}</p>
              </div>
              <div className="project-block">
                <span className="mono">SOLUTION</span>
                <p>{p.solution}</p>
                <div className="feature-tags">{p.features.map((f) => <span className="feature-tag" key={f}>{f}</span>)}</div>
              </div>
            </div>
            <div className="project-result"><TrendingUp size={16} /><span>{p.result}</span></div>
          </div>
        ))}
      </Sheet>

      {/* PACKAGES */}
      <Sheet id="packages" n="12" kicker="SOFTWARE PACKAGES" title="A starting point — every build is scoped to what you actually need." accent={THEME.packages}>
        <div className="pkg-grid">
          {PACKAGES.map((p) => (
            <div className={`pkg-card ${p.featured ? "featured" : ""}`} key={p.tier}>
              {p.featured && <span className="pkg-flag mono">MOST CHOSEN</span>}
              <div className="pkg-tier">{p.tier}</div>
              <div className="pkg-fit mono">SUITABLE FOR</div>
              <div className="pkg-includes" style={{ marginBottom: 14 }}>{p.fit}</div>
              <div className="pkg-fit mono">INCLUDES</div>
              <div className="pkg-includes">{p.includes}</div>
            </div>
          ))}
        </div>
        <p className="pkg-note">Pricing depends on requirements, users, modules and integrations. <b>Contact us for a proposal scoped to your business.</b></p>
      </Sheet>

      {/* CONTACT */}
      <section id="contact" className="sheet contact-sheet">
        <Crosshairs />
        <SitePlanBackdrop />
        <div className="contact-inner">
          <span className="mono" style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>SHEET 13 / 13 — LET'S BUILD</span>
          <h2 style={{ marginTop: 16 }}>Let's build your digital business.</h2>
          <p>Tell us what you need. We'll design the solution — and scope it around your business, not the other way around.</p>
          <div className="contact-services">
            {["CRM", "ERP", "AI", "Automation", "Construction Software", "CAD/BIM", "Web", "Mobile", "Integrations"].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="contact-actions">
            <a className="btn-on-dark" href="mailto:hello@keystonedigital.com"><Send size={14} /> Email us</a>
            <a className="btn-on-dark-ghost" href="tel:+10000000000"><Phone size={14} /> Call us</a>
            <a className="btn-on-dark-ghost" href="https://wa.me/10000000000" target="_blank" rel="noopener noreferrer"><MessageCircle size={14} /> WhatsApp</a>
          </div>
          <div className="contact-details">
            <div className="contact-detail"><Mail size={14} /> hello@keystonedigital.com</div>
            <div className="contact-detail"><Phone size={14} /> +1 (000) 000-0000</div>
            <div className="contact-detail"><Globe size={14} /> www.keystonedigital.com</div>
            <div className="contact-detail"><MapPin size={14} /> Available worldwide</div>
          </div>
        </div>
      </section>

      <div className="footer mono">© {new Date().getFullYear()} KEYSTONE DIGITAL SYSTEMS — SOFTWARE SOLUTIONS PORTFOLIO</div>
    </div>
  );
}