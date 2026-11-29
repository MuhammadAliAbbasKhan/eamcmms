// src/pages/HomePage.jsx
import React, { useState, useEffect } from "react";

export default function HomePage() {
  const [activeProblem, setActiveProblem] = useState("clean-data");

  // Problem cards data
  const problems = [
    {
      id: "clean-data",
      label: "Problem 1",
      title: "Clean Data",
      description:
        "Your CMMS logs that work happened, not which work actually prevents failure.",
      panel: {
        title: "How Redlist solves Clean Data",
        description:
          "Redlist structures data around what prevents failure: a granular asset-to-component hierarchy with standardized specs, so every record ties to the failure it is meant to prevent. Clean by design, not cleaned after the fact.",
        tags: ["Uptime", "Cost"],
        roles: [
          {
            role: "Maintenance & Reliability",
            person: "Reliability Engineer, Reliability Manager",
            status: "Solved",
            statusColor: "emerald",
            problem:
              "Work history is logged against 'the line,' not the component that actually failed.",
            solution:
              "Redlist: Asset-to-component hierarchy ties every record to a specific failure point.",
          },
          {
            role: "Insights & Leadership",
            person: "VP Operations",
            status: "Influenced",
            statusColor: "blue",
            problem:
              "Cost and failure reporting can't be trusted because the underlying data is inconsistent.",
            solution:
              "Redlist: Standardized specs make rollups and KPIs reliable.",
          },
          {
            role: "Procurement",
            person: "Buyer / Planner",
            status: "Adjacent",
            statusColor: "amber",
            problem:
              "Spare-part records don't map cleanly to the equipment they belong to.",
            solution: null,
          },
        ],
      },
    },
    {
      id: "field-data-collection",
      label: "Problem 2",
      title: "Field Data Collection",
      description:
        "The people closest to the equipment capture the least usable data.",
      panel: {
        title: "How Redlist solves Field Data Collection",
        description:
          "Mobile-first, offline-capable routes and forms put structured capture in the technician's hand, on-asset specs, guided tasks, and as-found/as-left evidence, so field reality reaches the system without paper or re-keying.",
        tags: ["Throughput", "Compliance"],
        roles: [
          {
            role: "Production & Operations",
            person: "Shift Supervisor, Operator",
            status: "Solved",
            statusColor: "emerald",
            problem:
              "Field checks live on clipboards and never make it into a system anyone can act on.",
            solution:
              "Redlist: Mobile, offline route and inspection capture, synced automatically.",
          },
          {
            role: "Maintenance & Reliability",
            person: "Maintenance Planner",
            status: "Solved",
            statusColor: "emerald",
            problem:
              "As-found / as-left condition is rarely captured, so planning runs blind.",
            solution:
              "Redlist: Guided tasks capture evidence at the point of work.",
          },
          {
            role: "Quality",
            person: "Quality Manager",
            status: "Influenced",
            statusColor: "blue",
            problem:
              "Compliance evidence is reconstructed after the fact instead of captured live.",
            solution:
              "Redlist: Digital forms create audit-ready records automatically.",
          },
        ],
      },
    },
    {
      id: "work-assurance",
      label: "Problem 3",
      title: "Work Assurance",
      description:
        "No proof the right work was done correctly, on the right asset, on time.",
      panel: {
        title: "How Redlist solves Work Assurance",
        description:
          "Redlist enforces PM compliance, schedule compliance, and proof of execution at the point of work, so leaders can see wrench time and completion quality instead of assuming it.",
        tags: ["Uptime", "Safety", "Compliance"],
        roles: [
          {
            role: "Maintenance & Reliability",
            person: "Maintenance Manager",
            status: "Solved",
            statusColor: "emerald",
            problem:
              "No reliable proof that PMs were completed on the right asset, on time.",
            solution:
              "Redlist: PM compliance and proof of execution enforced at the point of work.",
          },
          {
            role: "Planning & Scheduling",
            person: "Production Planner",
            status: "Influenced",
            statusColor: "blue",
            problem:
              "Schedule compliance is a guess because completion quality isn't visible.",
            solution:
              "Redlist: Wrench-time and completion data feed scheduling decisions.",
          },
          {
            role: "Insights & Leadership",
            person: "Plant Manager",
            status: "Influenced",
            statusColor: "blue",
            problem:
              "Safety-critical work can't be verified without chasing paper.",
            solution:
              "Redlist: Execution evidence rolls up to leadership dashboards.",
          },
        ],
      },
    },
    {
      id: "data-silos",
      label: "Problem 4",
      title: "Data Silos",
      description:
        "Reliability data sits trapped apart from the CMMS, ERP, and sensors.",
      panel: {
        title: "How Redlist solves Data Silos",
        description:
          "Redlist unifies reliability data and syncs bidirectionally with the CMMS/ERP and sensor streams you already run, creating one shared view of which work prevents failure, instead of duplicate, conflicting records across departments.",
        tags: ["Cost", "Throughput"],
        roles: [
          {
            role: "Insights & Leadership",
            person: "Reliability Manager",
            status: "Solved",
            statusColor: "emerald",
            problem:
              "Reliability data lives apart from the CMMS, ERP, and sensor systems.",
            solution:
              "Redlist: Bidirectional sync unifies reliability data with the systems you run.",
          },
          {
            role: "Warehouse & MRO",
            person: "Storeroom / MRO Lead",
            status: "Adjacent",
            statusColor: "amber",
            problem:
              "Duplicate, conflicting part and asset records across departments.",
            solution: null,
          },
          {
            role: "Procurement",
            person: "Procurement Manager",
            status: "No Play",
            statusColor: "slate",
            problem: "Vendor contract negotiation and sourcing strategy.",
            solution: null,
          },
        ],
      },
    },
  ];

  const activeProblemData = problems.find((p) => p.id === activeProblem);

  // Status color mapping
  const getStatusStyles = (color) => {
    const styles = {
      emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
      blue: "bg-blue-50 text-blue-700 border-blue-200",
      amber: "bg-amber-50 text-amber-700 border-amber-200",
      slate: "bg-slate-100 text-slate-500 border-slate-200",
    };
    return styles[color] || styles.slate;
  };

  return (
    <div className="font-sans text-neutral-900 bg-white antialiased">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative flex items-center overflow-hidden bg-gray-950"
        style={{ minHeight: "clamp(480px, 65vh, 760px)" }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <iframe
            src="https://customer-ndm9541wmwrnp4u3.cloudflarestream.com/637c67fffe8ff9769d94e1bc20702450/iframe?autoplay=true&muted=true&loop=true&controls=false&preload=metadata"
            allow="autoplay"
            className="absolute left-1/2"
            style={{
              border: "none",
              width: "max(100%, 177.78vh)",
              height: "max(100%, 56.25vw)",
              minWidth: "100%",
              minHeight: "100%",
              top: "50%",
              transform: "translate(-50%, -32%)",
            }}
            title="Redlist Hero Video"
          ></iframe>
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/30 pointer-events-none"
          aria-hidden="true"
        ></div>
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-24 text-white">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 max-w-3xl drop-shadow-lg text-white">
            Modern Reliability Centered Maintenance Software
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed drop-shadow">
            Redlist is the AI-powered Reliability Centered Maintenance platform
            for asset-intensive operations. Unify preventive, predictive, and
            condition-based maintenance, prove the work that actually prevents
            failure, and turn reliability into measurable uptime and ROI.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="/demo/"
              className="inline-flex items-center gap-2 bg-[#e4002b] hover:bg-red-700 text-white font-semibold rounded-md px-7 py-3.5 text-base transition-colors shadow-lg"
            >
              Book a Demo
            </a>
            <a
              href="/contact/"
              className="inline-flex items-center gap-2 border border-white/60 hover:border-white text-white hover:bg-white/10 font-semibold rounded-md px-7 py-3.5 text-base transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* ===== AI AGENT BANNER ===== */}
      <div className="bg-white">
        <p className="max-w-6xl mx-auto px-6 py-5 text-base md:text-lg text-gray-600 text-center">
          Prefer to talk through it first? Redd, our AI Agent can answer
          questions and book your demo right in the chat.
        </p>
      </div>

      {/* ===== TRUSTED BY SECTION ===== */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-wider mb-8">
            Trusted By Industry Professionals Everyday
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            <img
              src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/1c67d587-63a7-4e9c-227b-7f63a9b8b100/public"
              alt="UPM Company Logo"
              className="h-8 w-auto object-contain"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/ec4837a6-016d-4c7a-cafd-04a75916c100/public"
              alt="Dart Reflex"
              className="h-8 w-auto object-contain"
              loading="lazy"
            />
            <img
              src="/images/svg/cascades-logo.svg"
              alt="Cascades Logo"
              className="h-8 w-auto object-contain"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/0f18414c-b060-40d7-6a21-679c18859f00/public"
              alt="Ahlstrom Munksjö Logo"
              className="h-8 w-auto object-contain"
              loading="lazy"
            />
            <img
              src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/d4cf2431-5aa5-4c88-0079-78cc654aea00/public"
              alt="Steel Dynamics"
              className="h-8 w-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ===== REVIEWS BADGE BAR ===== */}
      <div className="bg-gray-50 border-y border-gray-200 py-6">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-700">
              4.7 Star Rating
            </span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-4 h-4 text-yellow-400 fill-current"
                  viewBox="0 0 576 512"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
                </svg>
              ))}
            </div>
          </div>
          <div className="w-px h-6 bg-gray-300 hidden sm:block"></div>
          <a
            href="https://www.g2.com/products/redlist/reviews"
            target="_blank"
            rel="noopener"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img
              src="/images/svg/g2-seeklogo.com-2.svg"
              alt="G2 logo"
              className="h-6 w-auto"
            />
          </a>
          <a
            href="https://www.softwareadvice.com/cmms/redlist-profile/"
            target="_blank"
            rel="noopener"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img
              src="/images/svg/1626659199-software-advice-social-proof.svg"
              alt="Software Advice logo"
              className="h-6 w-auto"
            />
          </a>
          <a
            href="https://www.getapp.com/operations-management-software/a/redlist/"
            target="_blank"
            rel="noopener"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img
              src="/images/svg/image.svg"
              alt="GetApp Logo"
              className="h-6 w-auto"
            />
          </a>
          <a
            href="https://www.capterra.com/p/186552/REDLIST/"
            target="_blank"
            rel="noopener"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img
              src="/images/svg/1626659190-capterra-social-proof.svg"
              alt="Capterra Logo"
              className="h-6 w-auto"
            />
          </a>
          <a
            href="https://sourceforge.net/software/product/REDLIST/"
            target="_blank"
            rel="noopener"
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <img
              src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/ed2ffc57-9b80-4adc-05ca-944b92b96300/public"
              alt="SourceForge Logo"
              className="h-6 w-auto"
            />
          </a>
        </div>
      </div>

      {/* ===== RELIABILITY PROBLEMS SECTION ===== */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-red-400 mb-3">
              Where reliability breaks down
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 !text-white">
              Where is your operation bleeding?
            </h2>
            <p className="text-lg text-gray-300">
              Most plants already run a CMMS or ERP. Those systems record that
              work happened, not which work prevents failure. Four problems sit
              underneath nearly every reliability loss. Pick one to see who feels
              it and where Redlist actually plays.
            </p>
          </div>

          {/* Problem Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {problems.map((problem) => (
              <button
                key={problem.id}
                type="button"
                onClick={() => setActiveProblem(problem.id)}
                className={`text-left rounded-xl border p-5 transition-colors ${
                  activeProblem === problem.id
                    ? "border-[#e4002b] bg-[#e4002b1f] vm-card-active"
                    : "border-white/15 bg-white/5 hover:bg-white/10"
                }`}
              >
                <span className="block text-xs font-semibold uppercase tracking-wide text-[#e4002b] mb-2">
                  {problem.label}
                </span>
                <span className="block text-lg font-bold mb-2">
                  {problem.title}
                </span>
                <span className="block text-sm text-gray-300 leading-relaxed">
                  {problem.description}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-sm font-semibold mt-3 ${
                    activeProblem === problem.id ? "text-[#ff5a5a]" : "text-white"
                  }`}
                >
                  See where it hits →
                </span>
              </button>
            ))}
          </div>

          {/* Detail Panel */}
          {activeProblemData && (
            <div className="mt-8">
              <div className="rounded-2xl bg-white text-gray-900 p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div className="max-w-2xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {activeProblemData.panel.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {activeProblemData.panel.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    {activeProblemData.panel.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold bg-gray-100 text-gray-700 rounded-full px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="divide-y divide-gray-100 border-t border-gray-100">
                  {activeProblemData.panel.roles.map((role, index) => (
                    <div
                      key={index}
                      className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 md:items-start"
                    >
                      <div className="md:col-span-3">
                        <p className="text-sm font-bold text-gray-900">
                          {role.role}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {role.person}
                        </p>
                      </div>
                      <div className="md:col-span-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStatusStyles(
                            role.statusColor
                          )}`}
                        >
                          {role.status}
                        </span>
                      </div>
                      <div className="md:col-span-7">
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {role.problem}
                        </p>
                        {role.solution && (
                          <p className="text-sm text-[#e4002b] font-medium mt-1">
                            {role.solution}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Legend + CTA */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mt-8">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                Solved — Redlist owns it
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-400"></span>
                Influenced — changes the decision
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                Adjacent — nearby, not the tool
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                No Play — honestly not us
              </span>
            </div>
            <a
              href="/demo/"
              className="inline-flex items-center justify-center rounded-lg bg-[#e4002b] px-6 py-3 font-semibold text-white hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              See it on your assets
            </a>
          </div>
        </div>
      </section>

      {/* ===== ONE PLATFORM SECTION ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              One Platform for the Whole Reliability Program
            </h2>
            <p className="text-gray-600">
              Four solutions on one system of record, so lubrication,
              maintenance, assets, and operators finally share the same data.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href="/lubrication-management/"
              className="group block rounded-xl border border-gray-200 p-6 hover:border-[#e4002b] hover:shadow-md transition-all"
            >
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors mb-2">
                Lubrication Management
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Precision lube routes, points, and specs that stop the failures
                that start with a missed grease point.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#e4002b] mt-4">
                Visit the page →
              </span>
            </a>
            <a
              href="/cmms/"
              className="group block rounded-xl border border-gray-200 p-6 hover:border-[#e4002b] hover:shadow-md transition-all"
            >
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors mb-2">
                CMMS
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Work orders, PMs, and mobile execution that prove the right work
                got done on the right asset.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#e4002b] mt-4">
                Visit the page →
              </span>
            </a>
            <a
              href="/enterprise-asset-management/"
              className="group block rounded-xl border border-gray-200 p-6 hover:border-[#e4002b] hover:shadow-md transition-all"
            >
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors mb-2">
                Enterprise Asset Management
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                A component-level asset hierarchy and reliability analytics that
                make cost and failure data trustworthy.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#e4002b] mt-4">
                Visit the page →
              </span>
            </a>
            <a
              href="/operator-basic-care/"
              className="group block rounded-xl border border-gray-200 p-6 hover:border-[#e4002b] hover:shadow-md transition-all"
            >
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors mb-2">
                Operator Basic Care
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Operator-led routines that catch problems early and make
                reliability everyone's job.
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#e4002b] mt-4">
                Visit the page →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ===== STORYLANE DEMO EMBED ===== */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              See Redlist in Action
            </h2>
            <p className="text-gray-600 mt-2">
              Take a self-guided tour of the platform, no form required.
            </p>
          </div>
          <div
            className="sl-embed"
            style={{
              position: "relative",
              paddingBottom: "calc(49.06% + 27px)",
              width: "100%",
              height: "0",
            }}
          >
            <iframe
              allow="fullscreen; camera; microphone"
              className="sl-demo"
              name="sl-embed"
              src="https://app.storylane.io/demo/uhyrimdica0u"
              style={{
                position: "absolute",
                top: "0",
                left: "0",
                width: "100%",
                height: "100%",
                border: "none",
                borderRadius: "0.75rem",
              }}
              title="Redlist Platform Demo"
            ></iframe>
          </div>
        </div>
      </section>

      {/* ===== REDLIST IS NOT ANOTHER CMMS ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#e4002b] mb-3">
                Redlist is not another CMMS
              </p>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                A list of assets on a work order is not a lube route
              </h2>
              <p className="text-gray-600 mb-6">
                Legacy CMMS platforms record that work happened. Redlist is
                built on Reliability Centered Maintenance, so it organizes
                everything around the work that actually prevents failure.
              </p>
              <ul className="space-y-4 text-gray-600">
                <li className="flex gap-3">
                  <svg
                    className="w-5 h-5 text-[#e4002b] flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-gray-900">
                      Rapid, Turn-Key Implementation:
                    </strong>{" "}
                    Deploy full-scale reliability programs in less than 7
                    days—no costly consultants required and no multi-year
                    rollout.
                  </span>
                </li>
                <li className="flex gap-3">
                  <svg
                    className="w-5 h-5 text-[#e4002b] flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-gray-900">
                      Unified Reliability Strategies:
                    </strong>{" "}
                    Preventive, predictive, condition-based, failure analysis,
                    and more—all managed in one intuitive system.
                  </span>
                </li>
                <li className="flex gap-3">
                  <svg
                    className="w-5 h-5 text-[#e4002b] flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-gray-900">
                      Enterprise-Ready Integration:
                    </strong>{" "}
                    Quickly sync with your ERP and legacy maintenance systems
                    for seamless data flow and reporting.
                  </span>
                </li>
                <li className="flex gap-3">
                  <svg
                    className="w-5 h-5 text-[#e4002b] flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-gray-900">
                      AI-Powered Expertise:
                    </strong>{" "}
                    Redlist's Maintenance Co-Pilot (Redd) and training modules
                    upskill every technician and engineer, regardless of
                    experience.
                  </span>
                </li>
                <li className="flex gap-3">
                  <svg
                    className="w-5 h-5 text-[#e4002b] flex-shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-gray-900">
                      Total Productive Maintenance (TPM) Enablement:
                    </strong>{" "}
                    Make reliability a shared, company-wide responsibility—not
                    just for the maintenance department.
                  </span>
                </li>
              </ul>
              <a
                href="/integrations/"
                className="inline-flex items-center gap-2 mt-8 bg-[#e4002b] text-white hover:bg-red-700 font-semibold rounded-md px-5 py-2.5 text-sm transition-colors"
              >
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5"
                  viewBox="0 0 320 512"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                >
                  <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z" />
                </svg>
                Browse Integrations
              </a>
            </div>
            <div className="flex justify-center">
              <img
                src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/2f878afe-6fa2-4429-c8a8-ca78da8dfd00/public"
                alt="Redlist Integration Graphic"
                className="w-full max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== BUILT FOR INDUSTRIES ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Built for Asset-Intensive Industries
            </h2>
            <p className="text-gray-600">
              Reliability looks different in every plant. Redlist is deployed
              where uptime is mission-critical.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <a
              href="/industries/manufacturing/"
              className="group block rounded-xl border border-gray-200 bg-white p-5 hover:border-[#e4002b] hover:shadow-md transition-all"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors mb-2">
                Manufacturing
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Keep production lines running and OEE climbing.
              </p>
            </a>
            <a
              href="/industries/oil-and-gas/"
              className="group block rounded-xl border border-gray-200 bg-white p-5 hover:border-[#e4002b] hover:shadow-md transition-all"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors mb-2">
                Oil & Gas
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Condition-based reliability from upstream to downstream.
              </p>
            </a>
            <a
              href="/industries/mining/"
              className="group block rounded-xl border border-gray-200 bg-white p-5 hover:border-[#e4002b] hover:shadow-md transition-all"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors mb-2">
                Mining
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Maximize availability on the assets that move the most tons.
              </p>
            </a>
            <a
              href="/industries/marine/"
              className="group block rounded-xl border border-gray-200 bg-white p-5 hover:border-[#e4002b] hover:shadow-md transition-all"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors mb-2">
                Marine
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Class-ready maintenance and compliance at sea.
              </p>
            </a>
            <a
              href="/industries/crane-and-rigging/"
              className="group block rounded-xl border border-gray-200 bg-white p-5 hover:border-[#e4002b] hover:shadow-md transition-all"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors mb-2">
                Crane & Rigging
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Inspection-driven uptime and safety for lifting fleets.
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* ===== PROVEN RESULTS ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900">
              Proven Results
            </h2>
            <h3 className="text-xl text-gray-600 mt-2">
              Real Customers, Real Results
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
              href="/case-study/redlist-health-safety-app-reduces-incidents-by-50/"
              className="group flex flex-col rounded-xl overflow-hidden border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all"
            >
              <div className="aspect-video overflow-hidden bg-gray-100">
                <img
                  src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/986bb40d-544f-4b01-591f-0d86f3955700/public"
                  alt="Steel Manufacturing Plant Worker"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col flex-1 p-5">
                <h3 className="text-base font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors leading-snug">
                  Redlist Health & Safety App Reduces Incidents by 50%
                </h3>
                <p className="text-sm text-gray-500 mt-2 flex-1 line-clamp-3">
                  A global steel production company with sites in the US and
                  over 90 years in the business has 53,000 employees globally.
                  The company has a wide scope, handling everything from the
                  mining of raw iron or...
                </p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500 font-medium">
                    Steel Manufacturing
                  </span>
                  <span className="text-xs bg-red-50 text-[#e4002b] font-semibold px-2 py-0.5 rounded-full">
                    Safety
                  </span>
                </div>
              </div>
            </a>
            <a
              href="/case-study/company-saves-5000-per-hour-in-equipment-downtime/"
              className="group flex flex-col rounded-xl overflow-hidden border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all"
            >
              <div className="aspect-video overflow-hidden bg-gray-100">
                <img
                  src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/f20ce608-a742-4e5e-416b-6dd62f603e00/public"
                  alt="Forklift in Plant"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col flex-1 p-5">
                <h3 className="text-base font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors leading-snug">
                  Company Saves $5,000 per Hour in Equipment Downtime
                </h3>
                <p className="text-sm text-gray-500 mt-2 flex-1 line-clamp-3">
                  For a wood manufacturing and distribution company with nearly
                  5,000 employees and 20 different locations spread across 13
                  states, the downtime costs caused by avoidable maintenance...
                </p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500 font-medium">
                    Pulp & Paper
                  </span>
                  <span className="text-xs bg-red-50 text-[#e4002b] font-semibold px-2 py-0.5 rounded-full">
                    CMMS
                  </span>
                </div>
              </div>
            </a>
            <a
              href="/case-study/atlas-container-predictive-maintenance-case-study/"
              className="group flex flex-col rounded-xl overflow-hidden border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all"
            >
              <div className="aspect-video overflow-hidden bg-gray-100">
                <img
                  src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/ff0f5176-4d44-4d64-19b0-777eab18fa00/public"
                  alt="Corrugated Plant"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col flex-1 p-5">
                <h3 className="text-base font-bold text-gray-900 group-hover:text-[#e4002b] transition-colors leading-snug">
                  Atlas Container – Transforming Maintenance Through
                  Digitization and Predictive Solutions
                </h3>
                <p className="text-sm text-gray-500 mt-2 flex-1 line-clamp-3">
                  Atlas Container improved uptime and reliability by switching
                  to Redlist's predictive maintenance software for
                  manufacturing, reducing downtime with real-time insights and
                  digital tracking....
                </p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-500 font-medium">
                    Corrugated Packaging Manufacturing
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIAL ===== */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 gap-8">
            <figure className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm flex flex-col">
              <div className="flex gap-1 mb-5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-gray-700 leading-relaxed flex-1 mb-6">
                "Easy to use, extremely helpful and reduces time spent filling
                out tedious forms and hunting for information..."
              </blockquote>
              <figcaption className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-600 shrink-0">
                  S
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Steve
                  </div>
                  <div className="text-xs text-gray-500">
                    , American Equipment
                  </div>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="bg-[#e4002b] py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-red-200 text-sm font-semibold uppercase tracking-widest mb-3">
            SCHEDULE A DEMO
          </p>
          <h2 className="text-3xl font-bold text-white mb-8">
            Start managing everything in one system
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2">
              <span className="text-white text-sm font-semibold">
                4.7 Star Rating
              </span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-3.5 h-3.5 text-yellow-300 fill-current"
                    viewBox="0 0 576 512"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
                  </svg>
                ))}
              </div>
            </div>
            <div className="flex gap-4 items-center">
              <a
                href="https://www.g2.com/products/redlist/reviews"
                target="_blank"
                rel="noopener"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <img
                  src="/images/svg/g2-seeklogo.com-2.svg"
                  alt="G2 logo"
                  className="h-5 w-auto brightness-0 invert"
                />
              </a>
              <a
                href="https://www.softwareadvice.com/cmms/redlist-profile/"
                target="_blank"
                rel="noopener"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <img
                  src="/images/svg/1626659199-software-advice-social-proof.svg"
                  alt="Software Advice logo"
                  className="h-5 w-auto brightness-0 invert"
                />
              </a>
              <a
                href="https://www.getapp.com/operations-management-software/a/redlist/"
                target="_blank"
                rel="noopener"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <img
                  src="/images/svg/image.svg"
                  alt="GetApp Logo"
                  className="h-5 w-auto brightness-0 invert"
                />
              </a>
              <a
                href="https://www.capterra.com/p/186552/REDLIST/"
                target="_blank"
                rel="noopener"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <img
                  src="/images/svg/1626659190-capterra-social-proof.svg"
                  alt="Capterra Logo"
                  className="h-5 w-auto brightness-0 invert"
                />
              </a>
              <a
                href="https://sourceforge.net/software/product/REDLIST/"
                target="_blank"
                rel="noopener"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <img
                  src="https://imagedelivery.net/B-j6vsWuYbe-G1_E9HQb5A/ed2ffc57-9b80-4adc-05ca-944b92b96300/public"
                  alt="SourceForge Logo"
                  className="h-5 w-auto brightness-0 invert"
                />
              </a>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/demo/"
              className="bg-white text-[#e4002b] hover:bg-gray-100 font-semibold rounded-md px-7 py-3.5 text-base transition-colors"
            >
              Book a Demo
            </a>
            <a
              href="/contact/"
              className="border border-red-300 text-white hover:bg-red-700 font-semibold rounded-md px-7 py-3.5 text-base transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export { HomePage };