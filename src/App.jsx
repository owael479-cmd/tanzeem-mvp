import React, { useMemo, useState } from "react";

const INITIAL_PROJECTS = [
  {
    id: "proj-1",
    nameAr: "كمبوند الواحة السكني — المرحلة الثانية",
    nameEn: "Al-Waha Residential Compound — Phase II",
    locationAr: "القاهرة الجديدة، مصر",
    locationEn: "New Cairo, Egypt",
    statusAr: "نشط",
    statusEn: "Active",
    plannedProgress: 72,
    budgetTotal: 42000000,
    budgetSpent: 28400000,
    subcontractors: [
      {
        id: "sub-1",
        name: "مؤسسة النور للأعمال الكهربائية",
        trade: "كهرباء",
        contact: "م. كريم منصور — 01012345678",
        assignedItemIds: ["boq-1"],
      },
      {
        id: "sub-2",
        name: "شركة الدلتا للسباكة والحريق",
        trade: "سباكة وحريق",
        contact: "أ. وائل حسن — 01098765432",
        assignedItemIds: ["boq-2", "boq-3"],
      },
      {
        id: "sub-3",
        name: "مقاولات الأفق للتشطيبات المعمارية",
        trade: "معماري",
        contact: "م. هاني صبري — 01144556677",
        assignedItemIds: ["boq-4"],
      },
    ],
    boqItems: [
      {
        id: "boq-1",
        code: "ELC-01",
        trade: "كهرباء",
        descriptionAr: "تأسيس كابلات ولوحات كهرباء الدور الأول والثاني",
        descriptionEn: "Electrical cables & DB rough-in — Floors 1 & 2",
        unit: "م.ط",
        totalQty: 2400,
        executedQty: 1860,
        approvedForBillingQty: 1650,
        unitRate: 450,
        subcontractorId: "sub-1",
      },
      {
        id: "boq-2",
        code: "PLM-02",
        trade: "سباكة",
        descriptionAr: "شبكة تغذية وصرف صحي الدور الثالث",
        descriptionEn: "Water supply & drainage network — Floor 3",
        unit: "نقطة / م.ط",
        totalQty: 600,
        executedQty: 420,
        approvedForBillingQty: 360,
        unitRate: 850,
        subcontractorId: "sub-2",
      },
      {
        id: "boq-3",
        code: "FIR-03",
        trade: "حريق",
        descriptionAr: "شبكة رشاشات وإنذار حريق بدروم وأرضي",
        descriptionEn: "Fire sprinklers & alarm network — Basement & Ground",
        unit: "نقطة",
        totalQty: 500,
        executedQty: 310,
        approvedForBillingQty: 280,
        unitRate: 920,
        subcontractorId: "sub-2",
      },
      {
        id: "boq-4",
        code: "ARC-04",
        trade: "معماري",
        descriptionAr: "محارة ودهانات داخلية للعمارات (A1 - A4)",
        descriptionEn: "Interior plaster & paint — Buildings A1–A4",
        unit: "م²",
        totalQty: 5000,
        executedQty: 3250,
        approvedForBillingQty: 2900,
        unitRate: 260,
        subcontractorId: "sub-3",
      },
    ],
    documents: [
      {
        id: "doc-101",
        title: "محضر استلام استشاري — كابلات الدور الأول",
        type: "استلام استشاري",
        trade: "كهرباء",
        boqItemId: "boq-1",
        subcontractorId: "sub-1",
        qtyAdded: 900,
        uploadedBy: "م. سارة عادل (DC)",
        timestamp: "2026-12-10 11:20 AM",
        status: "معتمد",
      },
      {
        id: "doc-102",
        title: "حصر أعمال سباكة الدور الثالث — أسبوع 48",
        type: "شيت حصر",
        trade: "سباكة",
        boqItemId: "boq-2",
        subcontractorId: "sub-2",
        qtyAdded: 180,
        uploadedBy: "م. محمود رجب (موقع)",
        timestamp: "2026-12-14 03:45 PM",
        status: "قيد المراجعة",
      },
      {
        id: "doc-103",
        title: "بيان تسليم أعمال حريق البدروم",
        type: "بيان تسليم أعمال",
        trade: "حريق",
        boqItemId: "boq-3",
        subcontractorId: "sub-2",
        qtyAdded: 140,
        uploadedBy: "م. سارة عادل (DC)",
        timestamp: "2026-12-15 09:10 AM",
        status: "معتمد",
      },
    ],
    drawings: [
      {
        id: "dwg-1",
        code: "DWG-ELC-104",
        title: "مخطط توزيع اللوحات الكهربائية — الدور الأول",
        revision: "Rev.03 (Approved)",
        date: "2026-11-28",
        trade: "كهرباء",
      },
      {
        id: "dwg-2",
        code: "DWG-PLM-208",
        title: "مخطط الصرف والتغذية — الدور الثالث",
        revision: "Rev.02 (Approved)",
        date: "2026-12-02",
        trade: "سباكة",
      },
      {
        id: "dwg-3",
        code: "DWG-ARC-012",
        title: "تفاصيل التشطيبات المعمارية — عمارة A2",
        revision: "Rev.04 (IFC)",
        date: "2026-12-08",
        trade: "معماري",
      },
    ],
  },
  {
    id: "proj-2",
    nameAr: "مول النخيل التجاري والإداري",
    nameEn: "Al-Nakheel Commercial & Admin Mall",
    locationAr: "الشيخ زايد، مصر",
    locationEn: "Sheikh Zayed, Egypt",
    statusAr: "قيد التسليم",
    statusEn: "Handover Phase",
    plannedProgress: 85,
    budgetTotal: 65000000,
    budgetSpent: 51200000,
    subcontractors: [
      {
        id: "sub-201",
        name: "شركة الوفاء للأنظمة الكهروميكانيكية",
        trade: "كهرباء وحريق",
        contact: "م. تامر فؤاد — 01223344556",
        assignedItemIds: ["boq-201"],
      },
    ],
    boqItems: [
      {
        id: "boq-201",
        code: "MEP-11",
        trade: "كهرباء",
        descriptionAr: "تغذية المحلات التجارية ولوحات التوزيع الرئيسية",
        descriptionEn: "Retail units power feed & main DBs",
        unit: "م.ط",
        totalQty: 3200,
        executedQty: 2560,
        approvedForBillingQty: 2400,
        unitRate: 620,
        subcontractorId: "sub-201",
      },
    ],
    documents: [
      {
        id: "doc-201",
        title: "محضر استلام نهائي — لوحات الدور الأرضي",
        type: "استلام استشاري",
        trade: "كهرباء",
        boqItemId: "boq-201",
        subcontractorId: "sub-201",
        qtyAdded: 800,
        uploadedBy: "م. كريم منصور (DC)",
        timestamp: "2026-12-12 01:15 PM",
        status: "معتمد",
      },
    ],
    drawings: [
      {
        id: "dwg-201",
        code: "DWG-MEP-009",
        title: "المخطط المعتمد للتغذية الكهربائية للمول",
        revision: "Rev.05 (Approved)",
        date: "2026-11-20",
        trade: "كهرباء",
      },
    ],
  },
];

const formatCurrency = (num) =>
  new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 0 }).format(num) + " ج.م";

export default function App() {
  const [lang, setLang] = useState("ar");
  const isAr = lang === "ar";

  // Screens: "login" | "hub" | "project"
  const [screen, setScreen] = useState("login");
  const [userEmail, setUserEmail] = useState("eng.omar@tanzeem.eg");
  const [role, setRole] = useState("pm"); // "pm" | "dc" | "sub"

  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState("proj-1");
  // Project tabs: "dashboard" | "doc" | "takeoff" | "drawings" | "boq" | "subcontractors"
  const [activeTab, setActiveTab] = useState("dashboard");

  // Modals
  const [showSubModal, setShowSubModal] = useState(false);
  const [showTakeOffModal, setShowTakeOffModal] = useState(false);

  // Add Subcontractor form state
  const [subName, setSubName] = useState("");
  const [subTrade, setSubTrade] = useState("كهرباء");
  const [subContact, setSubContact] = useState("");
  const [subSelectedBoqIds, setSubSelectedBoqIds] = useState([]);

  // Add Take-Off / Delivery form state (immediately updates BOQ executedQty)
  const [takeOffBoqId, setTakeOffBoqId] = useState("boq-1");
  const [takeOffSubId, setTakeOffSubId] = useState("sub-1");
  const [takeOffQty, setTakeOffQty] = useState("");
  const [takeOffDocType, setTakeOffDocType] = useState("شيت حصر");
  const [takeOffTitle, setTakeOffTitle] = useState("");
  const [takeOffStatus, setTakeOffStatus] = useState("معتمد");

  // AI Assistant state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "أهلاً بك في مساعد تنظيم (Tanzeem) الذكي. اسألني في أي وقت عن نسب إنجاز البنود، أو كميات الحصر المنفذة، أو استلامات مقاولي الباطن، أو مكان أي مستند.",
    },
  ]);

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) || projects[0],
    [projects, activeProjectId]
  );

  // Portfolio metrics across all projects
  const portfolioStats = useMemo(() => {
    const totalBudget = projects.reduce((acc, p) => acc + p.budgetTotal, 0);
    const totalSpent = projects.reduce((acc, p) => acc + p.budgetSpent, 0);
    const totalSubs = projects.reduce((acc, p) => acc + p.subcontractors.length, 0);
    const avgCompletion = Math.round(
      projects.reduce((acc, p) => {
        const boqTotal = p.boqItems.reduce((s, b) => s + b.totalQty * b.unitRate, 0) || 1;
        const boqExec = p.boqItems.reduce((s, b) => s + b.executedQty * b.unitRate, 0);
        return acc + (boqExec / boqTotal) * 100;
      }, 0) / Math.max(projects.length, 1)
    );
    return { totalBudget, totalSpent, totalSubs, avgCompletion };
  }, [projects]);

  // Project-level calculated metrics
  const projectMetrics = useMemo(() => {
    const items = activeProject.boqItems;
    const totalContractValue = items.reduce((s, b) => s + b.totalQty * b.unitRate, 0);
    const executedValue = items.reduce((s, b) => s + b.executedQty * b.unitRate, 0);
    const approvedBillingValue = items.reduce(
      (s, b) => s + b.approvedForBillingQty * b.unitRate,
      0
    );
    const pendingBillingValue = Math.max(0, executedValue - approvedBillingValue);
    const completionPct =
      totalContractValue > 0 ? Math.round((executedValue / totalContractValue) * 100) : 0;

    return {
      totalContractValue,
      executedValue,
      approvedBillingValue,
      pendingBillingValue,
      completionPct,
    };
  }, [activeProject]);

  const handleOpenProject = (projId, tab = "dashboard") => {
    setActiveProjectId(projId);
    const found = projects.find((p) => p.id === projId);
    if (found?.boqItems?.[0]) setTakeOffBoqId(found.boqItems[0].id);
    if (found?.subcontractors?.[0]) setTakeOffSubId(found.subcontractors[0].id);
    setActiveTab(tab);
    setScreen("project");
  };

  const handleAddSubcontractor = (e) => {
    e.preventDefault();
    if (!subName.trim()) return;
    const newSubId = `sub-${Date.now()}`;
    const newSub = {
      id: newSubId,
      name: subName.trim(),
      trade: subTrade,
      contact: subContact.trim() || "غير مسجل",
      assignedItemIds: subSelectedBoqIds,
    };

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== activeProject.id) return proj;
        const updatedBoq = proj.boqItems.map((b) =>
          subSelectedBoqIds.includes(b.id) ? { ...b, subcontractorId: newSubId } : b
        );
        return {
          ...proj,
          subcontractors: [...proj.subcontractors, newSub],
          boqItems: updatedBoq,
        };
      })
    );

    setTakeOffSubId(newSubId);
    setSubName("");
    setSubContact("");
    setSubSelectedBoqIds([]);
    setShowSubModal(false);
  };

  const handleAddTakeOff = (e) => {
    e.preventDefault();
    const qtyNum = parseFloat(takeOffQty);
    if (isNaN(qtyNum) || qtyNum <= 0) return;

    const targetItem = activeProject.boqItems.find((b) => b.id === takeOffBoqId);
    if (!targetItem) return;

    const docId = `doc-${Date.now()}`;
    const nowStr = new Date().toLocaleString("ar-EG", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

    const newDoc = {
      id: docId,
      title:
        takeOffTitle.trim() ||
        `${takeOffDocType} — ${targetItem.descriptionAr} (+${qtyNum} ${targetItem.unit})`,
      type: takeOffDocType,
      trade: targetItem.trade,
      boqItemId: targetItem.id,
      subcontractorId: takeOffSubId || targetItem.subcontractorId,
      qtyAdded: qtyNum,
      uploadedBy: "مهندس الموقع / DC",
      timestamp: nowStr,
      status: takeOffStatus,
    };

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== activeProject.id) return proj;
        const updatedBoq = proj.boqItems.map((b) => {
          if (b.id !== targetItem.id) return b;
          const nextExecuted = Math.min(b.totalQty, b.executedQty + qtyNum);
          const addedApproved = takeOffStatus === "معتمد" ? qtyNum : 0;
          const nextApproved = Math.min(nextExecuted, b.approvedForBillingQty + addedApproved);
          return {
            ...b,
            executedQty: nextExecuted,
            approvedForBillingQty: nextApproved,
            subcontractorId: takeOffSubId || b.subcontractorId,
          };
        });
        return {
          ...proj,
          boqItems: updatedBoq,
          documents: [newDoc, ...proj.documents],
        };
      })
    );

    setTakeOffQty("");
    setTakeOffTitle("");
    setShowTakeOffModal(false);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput.trim();
    const userMsg = { sender: "user", text: q };

    // Smart local assistant over current project state
    let reply = "";
    if (q.includes("نسبة") || q.includes("إنجاز") || q.includes("متبقي")) {
      const lines = activeProject.boqItems
        .map((b) => {
          const pct = Math.round((b.executedQty / b.totalQty) * 100);
          const rem = Math.max(0, b.totalQty - b.executedQty);
          return `• ${b.code} (${b.trade}): منفذ ${b.executedQty}/${b.totalQty} ${b.unit} (${pct}%) — متبقي ${rem} ${b.unit}`;
        })
        return `• ${b.code} (${b.trade}): منفذ ${b.executedQty}/${b.totalQty} ${b.unit} (${pct}%) — متبقي ${rem} ${b.unit}`;
        })
        .join("\n");
      reply = `نسبة الإنجاز الكلية لمشروع "${activeProject.nameAr}" هي ${projectMetrics.completionPct}%:
${lines}`;
    } else if (q.includes("مقاول") || q.includes("باطن") || q.includes("مستخلص")) {
      reply = `إجمالي الأعمال المنفذة في المشروع ${formatCurrency(
        projectMetrics.executedValue
      )}، منها ${formatCurrency(
        projectMetrics.approvedBillingValue
      )} جاهز للمستخلص و${formatCurrency(
        projectMetrics.pendingBillingValue
      )} قيد المراجعة/الاعتماد. عدد مقاولي الباطن المسجلين حالياً: ${
        activeProject.subcontractors.length
      }.`;
    } else if (q.includes("محضر") || q.includes("استلام") || q.includes("مستند") || q.includes("ورق")) {
      const latestDocs = activeProject.documents
        .slice(0, 3)
        .map((d) => `• [${d.status}] ${d.title} (${d.timestamp})`)
        .join("
");
      reply = `أحدث المستندات والتسليمات المسجلة في المشروع:
${latestDocs}`;
    } else {
      reply = `في مشروع "${activeProject.nameAr}"، لدينا ${
        activeProject.boqItems.length
      } بنود مقايسة و${activeProject.documents.length} مستند/تسليمة موثقة. يمكنك سؤالي عن نسبة إنجاز أي بند، أو مستحقات مقاولي الباطن، أو البحث عن محضر استلام معين.`;
    }

    setMessages((prev) => [...prev, userMsg, { sender: "ai", text: reply }]);
    setChatInput("");
  };

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="min-h-screen bg-slate-50 text-slate-900 flex flex-col"
    >
      {/* Top Formal Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setScreen(screen === "login" ? "login" : "hub")}
              className="flex items-center gap-2.5 text-right focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-900 text-white flex items-center justify-center font-extrabold text-lg shadow-sm">
                ت
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-slate-900 text-lg tracking-tight">
                    {isAr ? "تنظيم" : "Tanzeem"}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
                    ConTech MVP
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 hidden sm:block">
                  {isAr
                    ? "إدارة المستندات والحصر والمستخلصات للمقاولات"
                    : "Construction Docs, BOQ Take-Off & Billing"}
                </p>
              </div>
            </button>

            {screen !== "login" && (
              <nav className="hidden md:flex items-center gap-1 mr-4 border-r border-slate-200 pr-4">
                <button
                  onClick={() => setScreen("hub")}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
                    screen === "hub"
                      ? "bg-emerald-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {isAr ? "اللوحة العامة والمشاريع" : "Overview & Projects"}
                </button>
                {screen === "project" && (
                  <button
                    onClick={() => setScreen("project")}
                    className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-slate-800 text-white"
                  >
                    {isAr ? activeProject.nameAr : activeProject.nameEn}
                  </button>
                )}
              </nav>
            )}
          </div>

          <div className="flex items-center gap-2">
            {screen !== "login" && (
              <button
                onClick={() => setScreen("login")}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200"
              >
                {isAr ? "خروج" : "Sign out"}
              </button>
            )}
            <button
              onClick={() => setLang(isAr ? "en" : "ar")}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300"
            >
              {isAr ? "English" : "العربية"}
            </button>
          </div>
        </div>
      </header>

      {/* SCREEN 1: LOGIN */}
      {screen === "login" && (
        <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-900 text-white flex items-center justify-center font-extrabold text-2xl">
                ت
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-slate-900">
                  {isAr ? "تسجيل الدخول إلى تنظيم" : "Sign in to Tanzeem"}
                </h1>
                <p className="text-xs text-slate-500">
                  {isAr
                    ? "بيئة عمل موحدة للمقاول العام والباطن ومدير المشروع والـ DC"
                    : "Unified workspace for GC, Subcontractors, PM & DC"}
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setScreen("hub");
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? "البريد الإلكتروني أو رقم الهاتف" : "Email or Phone"}
                </label>
                <input
                  type="text"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? "كلمة المرور" : "Password"}
                </label>
                <input
                  type="password"
                  defaultValue="••••••••"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-800"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? "الدور الوظيفي" : "Workspace Role"}
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800"
                >
                  <option value="pm">
                    {isAr ? "مدير مشروع / مقاول عام" : "Project Manager / General Contractor"}
                  </option>
                  <option value="dc">
                    {isAr ? "مسؤول مستندات (DC) / مهندس موقع" : "Document Control / Site Engineer"}
                  </option>
                  <option value="sub">
                    {isAr ? "مقاول باطن" : "Subcontractor"}
                  </option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-sm shadow-sm transition"
              >
                {isAr ? "دخول إلى لوحة المشاريع" : "Enter Projects Hub"}
              </button>
            </form>
          </div>
        </main>
      )}

      {/* SCREEN 2: EXECUTIVE DASHBOARD & ALL PROJECTS */}
      {screen === "hub" && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                {isAr ? "اللوحة التنفيذية والمشاريع" : "Executive Dashboard & Projects"}
              </h1>
              <p className="text-sm text-slate-500">
                {isAr
                  ? "مؤشرات الأداء العامة ونسب الإنجاز والموقف المالي قبل الدخول لأي مشروع"
                  : "Portfolio progress, budget utilization, and active projects"}
              </p>
            </div>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">
                {isAr ? "متوسط الإنجاز الفعلي" : "Avg. Actual Progress"}
              </span>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-emerald-900">
                  {portfolioStats.avgCompletion}%
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  +4.2%
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">
                {isAr ? "إجمالي الميزانيات" : "Total Budgets"}
              </span>
              <div className="mt-2 text-lg sm:text-xl font-extrabold text-slate-900">
                {formatCurrency(portfolioStats.totalBudget)}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">
                {isAr ? "المنصرف الفعلي" : "Actual Spend"}
              </span>
              <div className="mt-2 text-lg sm:text-xl font-extrabold text-slate-800">
                {formatCurrency(portfolioStats.totalSpent)}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">
                {isAr ? "مقاولو الباطن النشطون" : "Active Subcontractors"}
              </span>
              <div className="mt-2 text-2xl font-extrabold text-emerald-900">
                {portfolioStats.totalSubs}
              </div>
            </div>
          </div>

          {/* Executive Graphs Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Graph 1: Completion by Project (Bar Chart) */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <h2 className="text-sm font-extrabold text-slate-900 mb-4">
                {isAr ? "نسبة الإنجاز حسب المشروع" : "Completion by Project"}
              </h2>
              <div className="space-y-4">
                {projects.map((p) => {
                  const totalV = p.boqItems.reduce((s, b) => s + b.totalQty * b.unitRate, 0) || 1;
                  const execV = p.boqItems.reduce((s, b) => s + b.executedQty * b.unitRate, 0);
                  const pct = Math.round((execV / totalV) * 100);
                  return (
                    <div key={p.id}>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-slate-700 truncate max-w-[210px]">
                          {isAr ? p.nameAr : p.nameEn}
                        </span>
                        <span className="text-emerald-900">{pct}%</span>
                      </div>
                      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-800 rounded-full transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Graph 2: Planned vs Actual SVG Chart */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-extrabold text-slate-900">
                  {isAr ? "المخطط مقابل الفعلي (ربع سنوي)" : "Planned vs. Actual"}
                </h2>
                <div className="flex items-center gap-3 text-[11px] font-semibold">
                  <span className="flex items-center gap-1 text-emerald-900">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-800 inline-block" />
                    {isAr ? "فعلي" : "Actual"}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block" />
                    {isAr ? "مخطط" : "Planned"}
                  </span>
                </div>
              </div>
              <svg viewBox="0 0 320 140" className="w-full h-36">
                <line x1="25" y1="115" x2="300" y2="115" stroke="#e2e8f0" strokeWidth="1.5" />
                <line x1="25" y1="75" x2="300" y2="75" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="25" y1="35" x2="300" y2="35" stroke="#f1f5f9" strokeWidth="1" />
                {/* Planned line */}
                <polyline
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                  points="35,105 120,82 205,54 290,28"
                />
                {/* Actual line */}
                <polyline
                  fill="none"
                  stroke="#065f46"
                  strokeWidth="3"
                  points="35,108 120,88 205,63 290,41"
                />
                <circle cx="35" cy="108" r="4" fill="#065f46" />
                <circle cx="120" cy="88" r="4" fill="#065f46" />
                <circle cx="205" cy="63" r="4" fill="#065f46" />
                <circle cx="290" cy="41" r="4.5" fill="#065f46" />
                <text x="35" y="132" fontSize="10" fill="#64748b" textAnchor="middle">
                  Q1
                </text>
                <text x="120" y="132" fontSize="10" fill="#64748b" textAnchor="middle">
                  Q2
                </text>
                <text x="205" y="132" fontSize="10" fill="#64748b" textAnchor="middle">
                  Q3
                </text>
                <text x="290" y="132" fontSize="10" fill="#64748b" textAnchor="middle">
                  Q4
                </text>
              </svg>
            </div>

            {/* Graph 3: Budget Execution Donut */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
              <h2 className="text-sm font-extrabold text-slate-900 mb-2">
                {isAr ? "نسبة استهلاك الميزانية" : "Budget Utilization"}
              </h2>
              <div className="flex items-center gap-4">
                <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0">
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="14"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="44"
                    fill="none"
                    stroke="#065f46"
                    strokeWidth="14"
                    strokeDasharray={`${Math.round(
                      (portfolioStats.totalSpent / Math.max(portfolioStats.totalBudget, 1)) * 276
                    )} 276`}
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                  <text
                    x="60"
                    y="64"
                    textAnchor="middle"
                    fontSize="16"
                    fontWeight="800"
                    fill="#0f172a"
                  >
                    {Math.round(
                      (portfolioStats.totalSpent / Math.max(portfolioStats.totalBudget, 1)) * 100
                    )}
                    %
                  </text>
                </svg>
                <div className="space-y-1.5 text-xs">
                  <div className="font-bold text-slate-800">
                    {isAr ? "المنصرف:" : "Spent:"} {formatCurrency(portfolioStats.totalSpent)}
                  </div>
                  <div className="text-slate-500">
                    {isAr ? "المتبقي:" : "Remaining:"}{" "}
                    {formatCurrency(
                      Math.max(0, portfolioStats.totalBudget - portfolioStats.totalSpent)
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* All Projects List */}
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900">
              {isAr ? "اختر مشروعاً للدخول إلى مساحة العمل" : "Select a Project Workspace"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => {
                const totalV =
                  proj.boqItems.reduce((s, b) => s + b.totalQty * b.unitRate, 0) || 1;
                const execV = proj.boqItems.reduce(
                  (s, b) => s + b.executedQty * b.unitRate,
                  0
                );
                const pct = Math.round((execV / totalV) * 100);
                return (
                  <div
                    key={proj.id}
                    onClick={() => handleOpenProject(proj.id, "dashboard")}
                    className="cursor-pointer bg-white hover:border-emerald-800 rounded-2xl border border-slate-200 p-5 shadow-sm transition flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 mb-2">
                          {isAr ? proj.statusAr : proj.statusEn}
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900">
                          {isAr ? proj.nameAr : proj.nameEn}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {isAr ? proj.locationAr : proj.locationEn}
                        </p>
                      </div>
                      <div className="text-left shrink-0">
                        <span className="text-xl font-extrabold text-emerald-900">{pct}%</span>
                        <p className="text-[11px] text-slate-400">
                          {isAr ? "إنجاز فعلي" : "Completed"}
                        </p>
                      </div>
                    </div>

                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-800 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600 pt-1 border-t border-slate-100">
                      <span>
                        {isAr ? "مقاولو الباطن:" : "Subcontractors:"}{" "}
                        <strong>{proj.subcontractors.length}</strong>
                      </span>
                      <span>
                        {isAr ? "بنود المقايسة:" : "BOQ Items:"}{" "}
                        <strong>{proj.boqItems.length}</strong>
                      </span>
                      <span className="font-bold text-emerald-900">
                        {isAr ? "فتح المشروع ←" : "Open Project →"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {/* SCREEN 3: PROJECT WORKSPACE (SEPARATE MODULES + QUICK ACTION BUTTONS) */}
      {screen === "project" && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Project Header + Required Side-by-Side Action Buttons */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <button
                onClick={() => setScreen("hub")}
                className="text-xs font-bold text-emerald-900 hover:underline mb-1 inline-block"
              >
                {isAr ? "← العودة إلى كل المشاريع" : "← Back to All Projects"}
              </button>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {isAr ? activeProject.nameAr : activeProject.nameEn}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                {isAr ? activeProject.locationAr : activeProject.locationEn} •{" "}
                {isAr ? "نسبة إنجاز المقاول من المقايسة:" : "Contractor BOQ Progress:"}{" "}
                <strong className="text-emerald-900">{projectMetrics.completionPct}%</strong>
              </p>
            </div>

            {/* Side-by-side buttons: Add Subcontractor + Add Take-Off for Subcontractor */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setShowSubModal(true)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs sm:text-sm font-bold shadow-sm transition"
              >
                {isAr ? "+ إضافة مقاول باطن" : "+ Add Subcontractor"}
              </button>
              <button
                onClick={() => {
                  if (activeProject.boqItems[0]) setTakeOffBoqId(activeProject.boqItems[0].id);
                  if (activeProject.subcontractors[0])
                    setTakeOffSubId(activeProject.subcontractors[0].id);
                  setShowTakeOffModal(true);
                }}
                className="px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold shadow-sm transition"
              >
                {isAr ? "+ إضافة حصر لمقاول باطن" : "+ Add Subcontractor Take-Off"}
              </button>
            </div>
          </div>

          {/* Dedicated Separate Cards/Sections Selector (Not a cramped table) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              {
                id: "dashboard",
                titleAr: "لوحة الإنجاز",
                titleEn: "Progress Dashboard",
                descAr: "نسبة إنجاز المقايسة والمستخلصات",
                descEn: "BOQ completion & billing",
              },
              {
                id: "doc",
                titleAr: "DOC",
                titleEn: "DOC",
                descAr: "محاضر التسليم وسجل الاعتمادات",
                descEn: "Handovers & audit trail",
              },
              {
                id: "takeoff",
                titleAr: "الحصورات",
                titleEn: "Take-Offs",
                descAr: "تنزيل كميات التسليمات فوراً",
                descEn: "Live BOQ quantity updates",
              },
              {
                id: "drawings",
                titleAr: "الرسومات النهائية",
                titleEn: "Final Drawings",
                descAr: "المخططات المعتمدة (IFC / Rev)",
                descEn: "Approved shop & IFC drawings",
              },
              {
                id: "boq",
                titleAr: "المقايسة",
                titleEn: "Contract BOQ",
                descAr: "بنود المقايسة والكميات الكلية",
                descEn: "Master BOQ quantities & rates",
              },
              {
                id: "subcontractors",
                titleAr: "المقاولون الباطن",
                titleEn: "Subcontractors",
                descAr: "إدارة مقاولي الباطن وحصرهم",
                descEn: "Manage subs & assigned scope",
              },
            ].map((mod) => {
              const active = activeTab === mod.id;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveTab(mod.id)}
                  className={`text-right p-3.5 rounded-2xl border transition flex flex-col justify-between gap-1.5 ${
                    active
                      ? "bg-emerald-900 text-white border-emerald-900 shadow-sm"
                      : "bg-white text-slate-800 border-slate-200 hover:border-emerald-700"
                  }`}
                >
                  <span className="text-sm font-extrabold">
                    {isAr ? mod.titleAr : mod.titleEn}
                  </span>
                  <span
                    className={`text-[11px] leading-snug ${
                      active ? "text-emerald-100" : "text-slate-500"
                    }`}
                  >
                    {isAr ? mod.descAr : mod.descEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* SECTION 1: CONTRACTOR COMPLETION & BILLING DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <span className="text-xs font-semibold text-slate-500">
                    {isAr ? "إنجاز المقاول من المقايسة" : "Contractor BOQ Completion"}
                  </span>
                  <div className="mt-2 text-2xl font-extrabold text-emerald-900">
                    {projectMetrics.completionPct}%
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full bg-emerald-800 rounded-full"
                      style={{ width: `${projectMetrics.completionPct}%` }}
                    />
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <span className="text-xs font-semibold text-slate-500">
                    {isAr ? "قيمة المنفذ حتى تاريخه" : "Executed Value to Date"}
                  </span>
                  <div className="mt-2 text-xl font-extrabold text-slate-900">
                    {formatCurrency(projectMetrics.executedValue)}
                  </div>
                  <span className="text-[11px] text-slate-400">
                    {isAr ? "من إجمالي:" : "Of total:"}{" "}
                    {formatCurrency(projectMetrics.totalContractValue)}
                  </span>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <span className="text-xs font-semibold text-slate-500">
                    {isAr ? "جاهز للمستخلص (معتمد)" : "Approved for Billing"}
                  </span>
                  <div className="mt-2 text-xl font-extrabold text-emerald-800">
                    {formatCurrency(projectMetrics.approvedBillingValue)}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <span className="text-xs font-semibold text-slate-500">
                    {isAr ? "قيد المراجعة / معلق" : "Pending / Under Review"}
                  </span>
                  <div className="mt-2 text-xl font-extrabold text-amber-700">
                    {formatCurrency(projectMetrics.pendingBillingValue)}
                  </div>
                </div>
              </div>

              {/* Per-Item Progress Breakdown */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                <h2 className="text-base font-extrabold text-slate-900">
                  {isAr
                    ? "نسب إنجاز بنود المقايسة والكميات المنفذة مقابل المتبقية"
                    : "BOQ Items Progress — Executed vs. Remaining"}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeProject.boqItems.map((item) => {
                    const pct = Math.min(
                      100,
                      Math.round((item.executedQty / Math.max(item.totalQty, 1)) * 100)
                    );
                    const rem = Math.max(0, item.totalQty - item.executedQty);
                    return (
                      <div
                        key={item.id}
                        className="border border-slate-200 rounded-xl p-4 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                            {item.code} • {item.trade}
                          </span>
                          <span className="text-sm font-extrabold text-emerald-900">{pct}%</span>
                        </div>
                        <p className="text-sm font-bold text-slate-900">
                          {isAr ? item.descriptionAr : item.descriptionEn}
                        </p>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-800 rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-slate-600 pt-1">
                          <span>
                            {isAr ? "منفذ:" : "Executed:"}{" "}
                            <strong className="text-slate-900">
                              {item.executedQty} {item.unit}
                            </strong>{" "}
                            / {item.totalQty}
                          </span>
                          <span>
                            {isAr ? "متبقي:" : "Remaining:"}{" "}
                            <strong className="text-emerald-900">
                              {rem} {item.unit}
                            </strong>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: DOC */}
          {activeTab === "doc" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {isAr
                      ? "DOC — مركز المستندات ومحاضر التسليم وسجل الإثبات"
                      : "DOC — Submittals, Handovers & Audit Trail"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? "كل تسليمة موثقة بتاريخ ووقت وربط مباشر ببند المقايسة ومقاول الباطن"
                      : "Every handover is timestamped and linked to a BOQ item and subcontractor"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowSubModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold"
                  >
                    {isAr ? "+ إضافة مقاول باطن" : "+ Add Subcontractor"}
                  </button>
                  <button
                    onClick={() => setShowTakeOffModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-900 text-white text-xs font-bold"
                  >
                    {isAr ? "+ إضافة حصر لمقاول باطن" : "+ Add Subcontractor Take-Off"}
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {activeProject.documents.map((doc) => {
                  const sub = activeProject.subcontractors.find(
                    (s) => s.id === doc.subcontractorId
                  );
                  const boq = activeProject.boqItems.find((b) => b.id === doc.boqItemId);
                  return (
                    <div
                      key={doc.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200">
                            {doc.type}
                          </span>
                          <span className="text-sm font-extrabold text-slate-900">{doc.title}</span>
                        </div>
                        <p className="text-xs text-slate-500">
                          {isAr ? "البند:" : "BOQ:"} <strong>{boq?.code || "-"}</strong> •{" "}
                          {isAr ? "مقاول الباطن:" : "Sub:"}{" "}
                          <strong>{sub?.name || "-"}</strong> •{" "}
                          {isAr ? "بواسطة:" : "By:"} {doc.uploadedBy} ({doc.timestamp})
                        </p>
                      </div>
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full self-start sm:self-center ${
                          doc.status === "معتمد"
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {doc.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SECTION 3: TAKE-OFFS (الحصورات) — IMMEDIATELY DEDUCTS/ADDS TO BOQ */}
          {activeTab === "takeoff" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {isAr
                      ? "الحصورات — تنزيل كميات التسليمات مباشرة على بنود المقايسة"
                      : "Quantity Take-Offs — Instant BOQ Quantity Updates"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? "بمجرد تسجيل تسليمة أو حصر لمقاول باطن، تُضاف الكمية فوراً للجدول وتُحدّث نسبة الإنجاز تلقائياً"
                      : "Recording a delivery immediately updates executed quantities and completion %"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowSubModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition"
                  >
                    {isAr ? "+ إضافة مقاول باطن" : "+ Add Subcontractor"}
                  </button>
                  <button
                    onClick={() => setShowTakeOffModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold transition"
                  >
                    {isAr ? "+ إضافة حصر لمقاول باطن" : "+ Add Subcontractor Take-Off"}
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold">
                      <th className="py-3 px-3">{isAr ? "البند" : "Item"}</th>
                      <th className="py-3 px-3">{isAr ? "مقاول الباطن" : "Subcontractor"}</th>
                      <th className="py-3 px-3">{isAr ? "إجمالي المقايسة" : "Total BOQ"}</th>
                      <th className="py-3 px-3">{isAr ? "المنفذ بالحصر" : "Executed"}</th>
                      <th className="py-3 px-3">{isAr ? "المتبقي" : "Remaining"}</th>
                      <th className="py-3 px-3">{isAr ? "نسبة الإنجاز" : "Progress"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeProject.boqItems.map((b) => {
                      const pct = Math.min(
                        100,
                        Math.round((b.executedQty / Math.max(b.totalQty, 1)) * 100)
                      );
                      const rem = Math.max(0, b.totalQty - b.executedQty);
                      const sub = activeProject.subcontractors.find(
                        (s) => s.id === b.subcontractorId
                      );
                      return (
                        <tr key={b.id} className="hover:bg-slate-50/70">
                          <td className="py-3 px-3 font-bold text-slate-900">
                            <span className="text-emerald-900 ml-1.5">{b.code}</span>
                            {isAr ? b.descriptionAr : b.descriptionEn}
                          </td>
                          <td className="py-3 px-3 text-slate-700">{sub?.name || "—"}</td>
                          <td className="py-3 px-3 font-semibold">
                            {b.totalQty} {b.unit}
                          </td>
                          <td className="py-3 px-3 font-extrabold text-emerald-900">
                            {b.executedQty} {b.unit}
                          </td>
                          <td className="py-3 px-3 font-bold text-slate-700">
                            {rem} {b.unit}
                          </td>
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-emerald-800 rounded-full"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className="font-extrabold text-emerald-900">{pct}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 4: FINAL DRAWINGS (الرسومات النهائية) */}
          {activeTab === "drawings" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">
                {isAr
                  ? "الرسومات النهائية المعتمدة (Approved & IFC Drawings)"
                  : "Approved & Final Construction Drawings"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeProject.drawings.map((dwg) => (
                  <div
                    key={dwg.id}
                    className="border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold mb-2">
                        <span className="text-emerald-900">{dwg.code}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800">
                          {dwg.revision}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900">{dwg.title}</h3>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                      <span>{dwg.trade}</span>
                      <span>{dwg.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 5: MASTER BOQ (المقايسة) */}
          {activeTab === "boq" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">
                {isAr ? "مقايسة المشروع (Master BOQ)" : "Project Master Bill of Quantities"}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold">
                      <th className="py-3 px-3">{isAr ? "الكود" : "Code"}</th>
                      <th className="py-3 px-3">{isAr ? "وصف البند" : "Description"}</th>
                      <th className="py-3 px-3">{isAr ? "الوحدة" : "Unit"}</th>
                      <th className="py-3 px-3">{isAr ? "الكمية الكلية" : "Total Qty"}</th>
                      <th className="py-3 px-3">{isAr ? "فئة السعر" : "Unit Rate"}</th>
                      <th className="py-3 px-3">{isAr ? "الإجمالي" : "Total Value"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeProject.boqItems.map((b) => (
                      <tr key={b.id}>
                        <td className="py-3 px-3 font-bold text-emerald-900">{b.code}</td>
                        <td className="py-3 px-3 font-semibold text-slate-900">
                          {isAr ? b.descriptionAr : b.descriptionEn}
                        </td>
                        <td className="py-3 px-3 text-slate-600">{b.unit}</td>
                        <td className="py-3 px-3 font-bold">{b.totalQty}</td>
                        <td className="py-3 px-3 text-slate-700">{formatCurrency(b.unitRate)}</td>
                        <td className="py-3 px-3 font-extrabold text-slate-900">
                          {formatCurrency(b.totalQty * b.unitRate)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SECTION 6: SUBCONTRACTORS (المقاولون الباطن) */}
          {activeTab === "subcontractors" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {isAr
                      ? "المقاولون الباطن في المشروع وحصر أعمالهم"
                      : "Project Subcontractors & Take-Offs"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? "أضف مقاول باطن جديد أو سجّل له حصر كميات تسليم مباشرة"
                      : "Add a new subcontractor or log quantity take-offs directly"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowSubModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition"
                  >
                    {isAr ? "+ إضافة مقاول باطن" : "+ Add Subcontractor"}
                  </button>
                  <button
                    onClick={() => setShowTakeOffModal(true)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-bold transition"
                  >
                    {isAr ? "+ إضافة حصر لمقاول باطن" : "+ Add Subcontractor Take-Off"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeProject.subcontractors.map((sub) => {
                  const subItems = activeProject.boqItems.filter(
                    (b) => b.subcontractorId === sub.id
                  );
                  const subExecutedVal = subItems.reduce(
                    (s, b) => s + b.executedQty * b.unitRate,
                    0
                  );
                  return (
                    <div
                      key={sub.id}
                      className="border border-slate-200 rounded-2xl p-4 space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
                          {sub.trade}
                        </span>
                        <h3 className="text-sm font-extrabold text-slate-900">{sub.name}</h3>
                        <p className="text-xs text-slate-500">{sub.contact}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-500">
                            {isAr ? "البنود المسندة:" : "Assigned BOQ:"}
                          </span>
                          <span className="font-bold text-slate-800">{subItems.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">
                            {isAr ? "قيمة المنفذ المحصور:" : "Executed Take-Off:"}
                          </span>
                          <span className="font-extrabold text-emerald-900">
                            {formatCurrency(subExecutedVal)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </main>
      )}

      {/* MODAL 1: ADD SUBCONTRACTOR */}
      {showSubModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">
                {isAr ? "إضافة مقاول باطن جديد" : "Add New Subcontractor"}
              </h3>
              <button
                onClick={() => setShowSubModal(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSubcontractor} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? "اسم شركة / مقاول الباطن" : "Subcontractor Name"}
                </label>
                <input
                  type="text"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder={isAr ? "مثال: شركة السلام للمقاولات" : "e.g., Al-Salam Contracting"}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? "التخصص" : "Trade / Specialty"}
                </label>
                <select
                  value={subTrade}
                  onChange={(e) => setSubTrade(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm bg-white"
                >
                  <option value="كهرباء">كهرباء</option>
                  <option value="سباكة">سباكة</option>
                  <option value="حريق">حريق</option>
                  <option value="معماري">معماري</option>
                  <option value="تكييف">تكييف</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? "بيانات التواصل (المسؤول / الهاتف)" : "Contact Info"}
                </label>
                <input
                  type="text"
                  value={subContact}
                  onChange={(e) => setSubContact(e.target.value)}
                  placeholder="م. أحمد علي — 01000000000"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? "ربط ببنود المقايسة (اختياري)" : "Assign BOQ Items (Optional)"}
                </label>
                <div className="max-h-28 overflow-y-auto border border-slate-200 rounded-xl p-2 space-y-1.5">
                  {activeProject.boqItems.map((b) => {
                    const checked = subSelectedBoqIds.includes(b.id);
                    return (
                      <label key={b.id} className="flex items-center gap-2 text-xs cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setSubSelectedBoqIds((prev) =>
                              checked ? prev.filter((id) => id !== b.id) : [...prev, b.id]
                            )
                          }
                        />
                        <span className="font-bold text-emerald-900">{b.code}</span>
                        <span className="truncate">{b.descriptionAr}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-900 text-white text-xs font-bold"
                >
                  {isAr ? "حفظ المقاول" : "Save Subcontractor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD TAKE-OFF / DELIVERY FOR SUBCONTRACTOR */}
      {showTakeOffModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">
                {isAr
                  ? "إضافة حصر / تسليمة لمقاول باطن"
                  : "Add Subcontractor Quantity Take-Off"}
              </h3>
              <button
                onClick={() => setShowTakeOffModal(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddTakeOff} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? "مقاول الباطن" : "Subcontractor"}
                </label>
                <select
                  value={takeOffSubId}
                  onChange={(e) => setTakeOffSubId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm bg-white"
                >
                  {activeProject.subcontractors.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.trade})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isAr ? "بند المقايسة" : "BOQ Item"}
                </label>
                <select
                  value={takeOffBoqId}
                  onChange={(e) => setTakeOffBoqId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm bg-white"
                >
                  {activeProject.boqItems.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.code} — {b.descriptionAr} ({b.executedQty}/{b.totalQty} {b.unit})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isAr ? "الكمية المسلمة" : "Delivered Qty"}
                  </label>
                  <input
                    type="number"
                    step="any"
                    min="0.1"
                    value={takeOffQty}
                    onChange={(e) => setTakeOffQty(e.target.value)}
                    placeholder="150"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isAr ? "حالة الاعتماد" : "Approval Status"}
                  </label>
                  <select
                    value={takeOffStatus}
                    onChange={(e) => setTakeOffStatus(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm bg-white"
                  >
                    <option value="معتمد">معتمد (جاهز للمستخلص)</option>
                    <option value="قيد المراجعة">قيد المراجعة</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isAr ? "نوع المستند" : "Document Type"}
                  </label>
                  <select
                    value={takeOffDocType}
                    onChange={(e) => setTakeOffDocType(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm bg-white"
                  >
                    <option value="شيت حصر">شيت حصر</option>
                    <option value="بيان تسليم أعمال">بيان تسليم أعمال</option>
                    <option value="استلام استشاري">استلام استشاري</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isAr ? "عنوان / ملاحظة" : "Title / Note"}
                  </label>
                  <input
                    type="text"
                    value={takeOffTitle}
                    onChange={(e) => setTakeOffTitle(e.target.value)}
                    placeholder={isAr ? "تسليم أسبوعي..." : "Weekly handover..."}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowTakeOffModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-900 text-white text-xs font-bold"
                >
                  {isAr ? "تسجيل وتحديث المقايسة فوراً" : "Save & Update BOQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ALWAYS-AVAILABLE AI ASSISTANT WIDGET */}
      <div className="fixed bottom-5 left-5 z-40">
        {chatOpen && (
          <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[460px]">
            <div className="bg-emerald-900 text-white px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-extrabold">
                  {isAr ? "مساعد تنظيم الذكي (AI)" : "Tanzeem AI Assistant"}
                </p>
                <p className="text-[11px] text-emerald-100">
                  {isAr
                    ? "اسأل عن الإنجاز، الحصورات، المقاولين، أو المستندات"
                    : "Ask about progress, take-offs, subs, or docs"}
                </p>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="text-emerald-100 hover:text-white font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 p-3.5 overflow-y-auto space-y-2.5 text-xs bg-slate-50">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl whitespace-pre-line leading-relaxed ${
                    m.sender === "user"
                      ? "bg-slate-800 text-white mr-6"
                      : "bg-white text-slate-800 border border-slate-200 ml-6"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSendChat}
              className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={
                  isAr ? "اكتب سؤالك هنا..." : "Ask anything about this project..."
                }
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-800"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-emerald-900 text-white text-xs font-bold"
              >
                {isAr ? "إرسال" : "Send"}
              </button>
            </form>
          </div>
        )}

        <button
          onClick={() => setChatOpen((o) => !o)}
          className="px-4 py-3 rounded-full bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 transition"
        >
          <span>🤖</span>
          <span>{isAr ? "مساعد تنظيم AI" : "Tanzeem AI"}</span>
        </button>
      </div>
    </div>
  );
}
