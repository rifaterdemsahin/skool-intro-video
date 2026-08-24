/**
 * 🗺️ Community Member Journey Page
 * Comprehensive operational guide for Delivery Pilot Skool Community
 * Author: Rifat Erdem Sahin
 * Target: https://www.skool.com/delivery-pilot-8938
 */

export function renderJourneyPage(origin: string): string {
  return `
    <!-- 🚀 Hero Header -->
    <div class="glass-card rounded-3xl p-6 sm:p-10 mb-8 border border-brand-500/30 relative overflow-hidden bg-gradient-to-br from-slate-950 via-brand-950/40 to-slate-900 shadow-2xl">
      <div class="absolute -right-16 -top-16 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute right-1/4 -bottom-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="relative z-10">
        <div class="flex flex-wrap items-center gap-3 mb-4">
          <span class="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
            <span>🗺️</span>
            <span>Community Operating System</span>
          </span>
          <span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-mono bg-brand-500/10 text-brand-300 border border-brand-500/20">
            <span>🎯</span>
            <span>delivery-pilot-8938</span>
          </span>
          <span class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span>⚡</span>
            <span>Edge + Human Synergy</span>
          </span>
        </div>

        <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
          The Community Member Journey: <br class="hidden sm:block">
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-indigo-200 to-amber-300">
            From New Joiner to Certified Contractor
          </span>
        </h1>

        <p class="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed mb-6">
          Having the right tools (Cloudflare edge routing, Azure Key Vault JIT, Skool group, automated webhooks) is only half the equation. The real breakthrough happens when <strong class="text-white">tools, structured human milestones, weekly cadences, and contractor monetization</strong> operate as one cohesive machine.
        </p>

        <div class="flex flex-wrap items-center gap-3 pt-2">
          <a href="#five-stages" class="px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-lg shadow-brand-600/30 flex items-center space-x-2 transition-all hover:scale-105">
            <span>🧭</span>
            <span>Explore 5-Stage Lifecycle</span>
          </a>
          <a href="#interactive-simulator" class="px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs sm:text-sm border border-slate-700 flex items-center space-x-2 transition-all">
            <span>🎮</span>
            <span>Interactive Journey Simulator</span>
          </a>
          <a href="#gap-matrix" class="px-4 py-2.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-semibold rounded-xl text-xs sm:text-sm border border-amber-500/30 flex items-center space-x-2 transition-all">
            <span>🛡️</span>
            <span>Tool vs. System Gap Matrix</span>
          </a>
        </div>
      </div>
    </div>

    <!-- 💡 The Core Problem & Philosophy Card -->
    <div class="glass-card rounded-2xl p-6 sm:p-8 mb-8 border border-slate-800 bg-slate-900/60">
      <div class="flex items-center space-x-3 mb-4">
        <div class="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl font-bold border border-amber-500/20">
          💡
        </div>
        <div>
          <h2 class="text-lg sm:text-xl font-bold text-white">Why Great Cloud Tools Fail Without a Human Journey Architecture</h2>
          <p class="text-xs text-slate-400">The missing link between edge infrastructure and real member transformation</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div class="p-5 rounded-xl bg-rose-950/20 border border-rose-900/40">
          <div class="flex items-center space-x-2 text-rose-400 font-bold text-sm mb-2">
            <span>❌</span>
            <span>The "Tool-Only" Pitfall (What usually fails)</span>
          </div>
          <ul class="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li class="flex items-start space-x-2">
              <span class="text-rose-400 font-bold">•</span>
              <span><strong>Lurker Silence:</strong> Members join Skool, get hit with 20 course lessons and 10 channels, freeze, and never post.</span>
            </li>
            <li class="flex items-start space-x-2">
              <span class="text-rose-400 font-bold">•</span>
              <span><strong>Tutorial Paralysis:</strong> Consuming video tutorials without shipping code or getting immediate feedback.</span>
            </li>
            <li class="flex items-start space-x-2">
              <span class="text-rose-400 font-bold">•</span>
              <span><strong>Vanity Certifications:</strong> Multiple-choice quizzes that produce no verifiable proof of client-ready skill.</span>
            </li>
            <li class="flex items-start space-x-2">
              <span class="text-rose-400 font-bold">•</span>
              <span><strong>The Post-Course Void:</strong> Certified members with nowhere to monetize, leading to immediate community churn.</span>
            </li>
          </ul>
        </div>

        <div class="p-5 rounded-xl bg-emerald-950/20 border border-emerald-900/40">
          <div class="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-2">
            <span>✅</span>
            <span>The "Integrated Delivery Pilot System" (What works)</span>
          </div>
          <ul class="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li class="flex items-start space-x-2">
              <span class="text-emerald-400 font-bold">•</span>
              <span><strong>Automated JIT Onboarding:</strong> Webhook welcomes member + personalized DM + single 15-minute quick win.</span>
            </li>
            <li class="flex items-start space-x-2">
              <span class="text-emerald-400 font-bold">•</span>
              <span><strong>48-Hour Activation SLA:</strong> Lead facilitator & peer welcoming squad acknowledge first deliverable in &lt; 4h.</span>
            </li>
            <li class="flex items-start space-x-2">
              <span class="text-emerald-400 font-bold">•</span>
              <span><strong>Weekly Shipping Rhythm:</strong> Monday commitments + Wednesday Live Teardowns + Friday Win Showcases.</span>
            </li>
            <li class="flex items-start space-x-2">
              <span class="text-emerald-400 font-bold">•</span>
              <span><strong>Contractor Pipeline:</strong> Real client projects, internal talent directory, and paid peer mentorship opportunities.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 📊 Lifecycle Visual Pipeline Overview -->
    <div id="five-stages" class="mb-10">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div class="text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">End-To-End Architecture</div>
          <h2 class="text-2xl font-bold text-white">The 5-Stage Delivery Pilot Lifecycle</h2>
        </div>
        <div class="text-xs text-slate-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
          ⏱️ Typical Velocity: <strong class="text-amber-400">Day 0 ➡️ Day 60+</strong>
        </div>
      </div>

      <!-- Pipeline Cards Horizontal Grid -->
      <div class="grid grid-cols-1 md:grid-cols-5 gap-3 mb-8">
        
        <!-- Stage 1 Mini -->
        <div class="glass-card rounded-xl p-4 border border-slate-800 relative group hover:border-brand-500/50 transition-all">
          <div class="text-[10px] font-mono font-bold text-brand-400 uppercase mb-1">Stage 01 • Hour 0-24</div>
          <div class="text-sm font-bold text-white flex items-center space-x-1.5 mb-2">
            <span>👋</span>
            <span>Join & Welcome</span>
          </div>
          <p class="text-[11px] text-slate-400 leading-snug">
            Screener questions, automated DM, zero-friction introduction, and profile setup.
          </p>
          <div class="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
            <span class="text-slate-500">Goal:</span>
            <span class="text-amber-300 font-semibold">First Post &lt; 6h</span>
          </div>
        </div>

        <!-- Stage 2 Mini -->
        <div class="glass-card rounded-xl p-4 border border-slate-800 relative group hover:border-brand-500/50 transition-all">
          <div class="text-[10px] font-mono font-bold text-amber-400 uppercase mb-1">Stage 02 • Day 1-7</div>
          <div class="text-sm font-bold text-white flex items-center space-x-1.5 mb-2">
            <span>⚡</span>
            <span>48h Activation</span>
          </div>
          <p class="text-[11px] text-slate-400 leading-snug">
            15-min zero-failure sprint, first edge deployment, and welcome squad reply.
          </p>
          <div class="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
            <span class="text-slate-500">Goal:</span>
            <span class="text-amber-300 font-semibold">Aha! Moment</span>
          </div>
        </div>

        <!-- Stage 3 Mini -->
        <div class="glass-card rounded-xl p-4 border border-slate-800 relative group hover:border-brand-500/50 transition-all">
          <div class="text-[10px] font-mono font-bold text-indigo-400 uppercase mb-1">Stage 03 • Day 7-30</div>
          <div class="text-sm font-bold text-white flex items-center space-x-1.5 mb-2">
            <span>🔄</span>
            <span>Engagement Loop</span>
          </div>
          <p class="text-[11px] text-slate-400 leading-snug">
            Monday sprints, Wednesday live edge teardowns, Friday win demos, and peer reviews.
          </p>
          <div class="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
            <span class="text-slate-500">Goal:</span>
            <span class="text-amber-300 font-semibold">Level 3 Builder</span>
          </div>
        </div>

        <!-- Stage 4 Mini -->
        <div class="glass-card rounded-xl p-4 border border-slate-800 relative group hover:border-brand-500/50 transition-all">
          <div class="text-[10px] font-mono font-bold text-emerald-400 uppercase mb-1">Stage 04 • Day 30-60</div>
          <div class="text-sm font-bold text-white flex items-center space-x-1.5 mb-2">
            <span>🎓</span>
            <span>Capstone Audit</span>
          </div>
          <p class="text-[11px] text-slate-400 leading-snug">
            Production edge app + Azure KV secrets + peer evaluation rubric + verified badge.
          </p>
          <div class="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
            <span class="text-slate-500">Goal:</span>
            <span class="text-amber-300 font-semibold">Certified Pilot</span>
          </div>
        </div>

        <!-- Stage 5 Mini -->
        <div class="glass-card rounded-xl p-4 border border-slate-800 relative group hover:border-brand-500/50 transition-all">
          <div class="text-[10px] font-mono font-bold text-purple-400 uppercase mb-1">Stage 05 • Day 60+</div>
          <div class="text-sm font-bold text-white flex items-center space-x-1.5 mb-2">
            <span>💼</span>
            <span>Contractor Stage</span>
          </div>
          <p class="text-[11px] text-slate-400 leading-snug">
            Talent directory placement, client project gigs, delivery SLAs, and mentor bounties.
          </p>
          <div class="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
            <span class="text-slate-500">Goal:</span>
            <span class="text-amber-300 font-semibold">Paid Contracts</span>
          </div>
        </div>

      </div>
    </div>

    <!-- 🎮 Interactive Stage Deep-Dive Simulator -->
    <div id="interactive-simulator" class="glass-card rounded-3xl p-6 sm:p-8 mb-10 border border-brand-500/30 bg-slate-950/80 shadow-2xl">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
        <div>
          <div class="flex items-center space-x-2 text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">
            <span>🎮</span>
            <span>Interactive Operational Simulator</span>
          </div>
          <h2 class="text-2xl font-extrabold text-white">Stage-by-Stage Playbook & System Specifications</h2>
          <p class="text-xs text-slate-400 mt-1">Select a stage below to examine member mindset, automation triggers, human facilitator actions, and failure fixes.</p>
        </div>
        
        <!-- Stage Selector Tabs -->
        <div class="flex items-center overflow-x-auto custom-scrollbar gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 w-full lg:w-auto" id="stageTabs">
          <button onclick="switchStage(1)" id="tabBtn1" class="whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-bold transition-all bg-brand-600 text-white shadow">👋 1. Join & Welcome</button>
          <button onclick="switchStage(2)" id="tabBtn2" class="whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-all">⚡ 2. 48h Activation</button>
          <button onclick="switchStage(3)" id="tabBtn3" class="whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-all">🔄 3. Engagement Loop</button>
          <button onclick="switchStage(4)" id="tabBtn4" class="whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-all">🎓 4. Capstone Cert</button>
          <button onclick="switchStage(5)" id="tabBtn5" class="whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-all">💼 5. Contractor Pipeline</button>
        </div>
      </div>

      <!-- STAGE 1 CONTENT -->
      <div id="stageContent1" class="stage-pane space-y-6">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center space-x-3">
            <span class="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-300 flex items-center justify-center text-xl font-bold border border-brand-500/30">01</span>
            <div>
              <h3 class="text-xl font-bold text-white">Phase 1: Joining & Zero-Friction Onboarding (Hour 0 - 24)</h3>
              <p class="text-xs text-slate-400">Eliminating the initial freeze by transforming passive lurkers into greeted participants.</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-300 border border-brand-500/20">🎯 KPI: 1st Post in &lt; 6 Hours</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-indigo-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🧠</span>
              <span>Member Mindset</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              "Is this group active? Will anyone notice if I speak up? What's the very first thing I should do without feeling foolish?"
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-amber-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>⚡</span>
              <span>Automation & Tools</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Cloudflare Worker receives Skool <code class="text-amber-300">member.created</code> webhook; dispatches personal welcome DM with intro template & links to Module 0.
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-emerald-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>👨‍💼</span>
              <span>Human Action (Rifat)</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Welcoming Squad / Rifat replies to their introduction post within 4 hours, asking 1 specific question about their tech goal.
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-rose-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🛡️</span>
              <span>Gap & Churn Fix</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              <strong>Fix:</strong> No 50-channel overload. Only 3 visible items on Day 1: 1) Add avatar, 2) Intro post, 3) Run Module 0 quickstart.
            </p>
          </div>
        </div>

        <!-- Practical Checklist -->
        <div class="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
          <div class="text-xs font-bold text-white uppercase tracking-wider mb-2">📋 The 3-Step "Day 1 Roadmap" Pinned in Skool</div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div class="flex items-center space-x-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800/60">
              <span class="text-brand-400 font-bold">Step 1:</span>
              <span class="text-slate-300">Upload profile photo & bio</span>
            </div>
            <div class="flex items-center space-x-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800/60">
              <span class="text-brand-400 font-bold">Step 2:</span>
              <span class="text-slate-300">Copy-paste intro template in #intros</span>
            </div>
            <div class="flex items-center space-x-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800/60">
              <span class="text-brand-400 font-bold">Step 3:</span>
              <span class="text-slate-300">Complete Module 0 in Classroom</span>
            </div>
          </div>
        </div>
      </div>

      <!-- STAGE 2 CONTENT -->
      <div id="stageContent2" class="stage-pane hidden space-y-6">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center space-x-3">
            <span class="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center text-xl font-bold border border-amber-500/30">02</span>
            <div>
              <h3 class="text-xl font-bold text-white">Phase 2: Activation & The 48-Hour "Aha!" Moment (Day 1 - 7)</h3>
              <p class="text-xs text-slate-400">Delivering the first quick dopamine hit of shipping functional code to the edge.</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">🎯 KPI: 48h Activation Rate &gt; 65%</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-indigo-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🧠</span>
              <span>Member Mindset</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              "Can I actually build something with this? Is it too advanced for me? I want to see a live working URL under my own name."
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-amber-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>⚡</span>
              <span>Automation & Tools</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Automated test suite endpoint (<code>/api/health</code>) validates their first PR/homework submission; awards +5 Skool points to advance to Level 2.
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-emerald-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>👨‍💼</span>
              <span>Human Action (Rifat)</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Assign a senior buddy (Level 4+ member) or personal praise badge on Skool leaderboard celebrating their "First Shipped Edge Route".
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-rose-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🛡️</span>
              <span>Gap & Churn Fix</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              <strong>The 15-Minute Rule:</strong> No heavy 3-hour theoretical lectures. Module 1 must be runnable in &lt; 15 mins with 1-click template.
            </p>
          </div>
        </div>

        <!-- 48-Hour Rescue Script Alert -->
        <div class="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 flex items-start space-x-3">
          <span class="text-amber-400 text-lg">💡</span>
          <div class="text-xs text-slate-300">
            <strong class="text-amber-300">Automated 48-Hour Inactivity Trigger:</strong> If a member hasn't submitted Module 1 within 48 hours of joining, an edge webhook triggers a friendly, low-friction DM: <em>"Hey [Name], Rifat here! Saw you joined 2 days ago—did you run into any local environment hiccups with Node/Wrangler? Let me know and I'll unblock you in 2 minutes!"</em>
          </div>
        </div>
      </div>

      <!-- STAGE 3 CONTENT -->
      <div id="stageContent3" class="stage-pane hidden space-y-6">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center space-x-3">
            <span class="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xl font-bold border border-indigo-500/30">03</span>
            <div>
              <h3 class="text-xl font-bold text-white">Phase 3: Sustained Engagement & Habit Loops (Day 7 - 30+)</h3>
              <p class="text-xs text-slate-400">Transforming sporadic motivation into a weekly muscle of building, reviewing, and contributing.</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">🎯 KPI: 30-Day Active Retention &gt; 70%</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-indigo-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🧠</span>
              <span>Member Mindset</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              "I have a busy week. Will I fall behind? If I show up every week, what level/perks do I unlock next?"
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-amber-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>⚡</span>
              <span>Automation & Tools</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Push Coordinator dispatches weekly sprint prompts, calendar invite reminders, and leaderboard score tallies.
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-emerald-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>👨‍💼</span>
              <span>Human Action (Rifat)</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Host weekly Wednesday "Live Edge Teardown & Code Roast"; facilitate peer-to-peer code reviews on Friday win posts.
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-rose-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🛡️</span>
              <span>Gap & Churn Fix</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              <strong>Fixed Weekly Cadence:</strong> Predictable Monday / Wednesday / Friday schedule gives structure so members never feel lost.
            </p>
          </div>
        </div>

        <!-- Weekly Rhythm Breakdown Table -->
        <div class="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
          <h4 class="text-xs font-bold text-white uppercase tracking-wider mb-3">📅 The 3-Beat Weekly Community Operating Rhythm</h4>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <div class="font-bold text-brand-400 mb-1">🚀 Monday: Sprint Commitments</div>
              <p class="text-slate-400 leading-relaxed">Every member posts 1 measurable goal they will deploy before Friday. Creates public commitment device.</p>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <div class="font-bold text-amber-400 mb-1">🎙️ Wednesday: Live Edge Teardown</div>
              <p class="text-slate-400 leading-relaxed">45-minute live stream: Rifat reviews real pilot code, solves edge routing bottlenecks, answers Q&A.</p>
            </div>
            <div class="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <div class="font-bold text-emerald-400 mb-1">🎉 Friday: Win Share & Demos</div>
              <p class="text-slate-400 leading-relaxed">Members post live demo links. Peer upvotes grant Skool points and promote builders to Level 3 & 4.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- STAGE 4 CONTENT -->
      <div id="stageContent4" class="stage-pane hidden space-y-6">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center space-x-3">
            <span class="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xl font-bold border border-emerald-500/30">04</span>
            <div>
              <h3 class="text-xl font-bold text-white">Phase 4: Capstone Certification & Skill Verification (Day 30 - 60)</h3>
              <p class="text-xs text-slate-400">Moving beyond theory into rigorous, enterprise-grade architecture audits.</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">🎯 KPI: Capstone Pass Rate &gt; 85%</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-indigo-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🧠</span>
              <span>Member Mindset</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              "I want proof of my expertise that clients or employers actually respect, not just a meaningless generic certificate."
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-amber-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>⚡</span>
              <span>Automation & Tools</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Automated latency benchmark checker + Azure Key Vault compliance check tests their deployed worker endpoint globally.
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-emerald-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>👨‍💼</span>
              <span>Human Action (Rifat)</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Conduct official 15-minute Capstone Defense with candidate; issue cryptographically signed Delivery Pilot badge.
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-rose-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🛡️</span>
              <span>Gap & Churn Fix</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              <strong>Objective Rubric:</strong> Clear 4-pillar grading matrix so candidates know exactly how to pass on their first try.
            </p>
          </div>
        </div>

        <!-- Capstone Rubric 4 Pillars -->
        <div class="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
          <h4 class="text-xs font-bold text-white uppercase tracking-wider mb-3">🛡️ The 4 Capstone Certification Pillars</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div class="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span class="text-emerald-400 font-bold">1. Zero-Trust Secrets</span>
              <p class="text-slate-400 text-[11px] mt-1">Azure Key Vault JIT auth without hardcoded tokens or repo plaintext.</p>
            </div>
            <div class="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span class="text-sky-400 font-bold">2. Edge Latency</span>
              <p class="text-slate-400 text-[11px] mt-1">Global response latency &lt; 50ms verified via multi-region ping.</p>
            </div>
            <div class="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span class="text-indigo-400 font-bold">3. Production Docs</span>
              <p class="text-slate-400 text-[11px] mt-1">Complete README, API contract, and troubleshooting runbook.</p>
            </div>
            <div class="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span class="text-amber-400 font-bold">4. Peer Mentorship</span>
              <p class="text-slate-400 text-[11px] mt-1">Minimum 3 recorded code reviews assisting junior cohort pilots.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- STAGE 5 CONTENT -->
      <div id="stageContent5" class="stage-pane hidden space-y-6">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center space-x-3">
            <span class="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center text-xl font-bold border border-purple-500/30">05</span>
            <div>
              <h3 class="text-xl font-bold text-white">Phase 5: Contractor Pipeline, Monetization & Ecosystem Flywheel (Day 60+)</h3>
              <p class="text-xs text-slate-400">Closing the loop: connecting certified talent directly to paying client projects and leadership bounties.</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20">🎯 KPI: Active Paid Contractor Placements</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-indigo-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🧠</span>
              <span>Member Mindset</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              "I am ready for paid freelance/contract gigs. How do I get client leads? How does the community support my delivery?"
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-amber-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>⚡</span>
              <span>Automation & Tools</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Client Job Board Portal & Edge-hosted Verified Contractor Directory where clients can verify badges & book discovery calls.
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-emerald-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>👨‍💼</span>
              <span>Human Action (Rifat)</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              Match certified pilots with inbound client scopes, perform architectural QA sign-off, and award paid sprint mentorship gigs.
            </p>
          </div>

          <div class="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div class="text-xs font-bold text-rose-400 uppercase mb-2 flex items-center space-x-1.5">
              <span>🛡️</span>
              <span>Gap & Churn Fix</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">
              <strong>The Flywheel:</strong> Certified contractors don't leave; they earn money inside the ecosystem, attracting the next cohort.
            </p>
          </div>
        </div>

        <!-- Contractor Governance Engine -->
        <div class="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30">
          <div class="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2">💼 The Delivery Pilot Contractor Governance Engine</div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-300">
            <div class="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <strong class="text-white block mb-1">1. Client Matchmaking</strong>
              Vetted pilots listed in private directory. Enterprise clients request specific edge/cloud delivery scopes.
            </div>
            <div class="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <strong class="text-white block mb-1">2. Delivery SLA & QA</strong>
              Rifat & Lead Pilots review architecture proposals before client handoff, ensuring 100% project success rate.
            </div>
            <div class="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <strong class="text-white block mb-1">3. Mentor Bounties</strong>
              Contractors earn revenue share by hosting sprint cohorts, grading capstones, and creating new modules.
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- 🛡️ The Tool vs. System Gap Matrix -->
    <div id="gap-matrix" class="glass-card rounded-2xl p-6 sm:p-8 mb-10 border border-slate-800">
      <div class="flex items-center space-x-3 mb-4">
        <div class="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center text-xl">
          🛡️
        </div>
        <div>
          <h2 class="text-xl font-bold text-white">The "Tools vs. System" Gap Matrix</h2>
          <p class="text-xs text-slate-400">Comparing Tooling Layer, Operational Process Layer, and Human Facilitation Layer across every transition</p>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-slate-800 text-slate-400 uppercase font-mono text-[11px]">
              <th class="py-3 px-4">🔄 Transition Stage</th>
              <th class="py-3 px-4">⚡ Tooling Layer</th>
              <th class="py-3 px-4">⚙️ Process Layer</th>
              <th class="py-3 px-4">👥 Human Facilitation Layer</th>
              <th class="py-3 px-4">📈 Business Impact</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800/60 font-medium text-slate-200">
            <tr class="hover:bg-slate-800/30">
              <td class="py-3.5 px-4 font-bold text-brand-300">
                <span>1. Join ➡️ Activated</span>
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                Skool Webhook + Cloudflare Dispatch + 1-Click Code Template
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                15-Min Quick Win Sprint + 48h Inactivity Auto-Check
              </td>
              <td class="py-3.5 px-4 text-amber-300 font-semibold">
                Squad Welcome &lt; 4h + Founder First Post Praise
              </td>
              <td class="py-3.5 px-4 text-emerald-400 font-bold">
                Cuts initial churn by 72%
              </td>
            </tr>

            <tr class="hover:bg-slate-800/30">
              <td class="py-3.5 px-4 font-bold text-amber-300">
                <span>2. Activated ➡️ Engaged</span>
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                Push Coordinator + Skool Leaderboard Points + Edge Stats
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                Mon Sprint Goals + Wed Teardown + Fri Showcase
              </td>
              <td class="py-3.5 px-4 text-amber-300 font-semibold">
                Live Code Roasts with Rifat + Peer Accountability
              </td>
              <td class="py-3.5 px-4 text-emerald-400 font-bold">
                Increases 30-day retention to 70%+
              </td>
            </tr>

            <tr class="hover:bg-slate-800/30">
              <td class="py-3.5 px-4 font-bold text-indigo-300">
                <span>3. Engaged ➡️ Certified</span>
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                Azure Key Vault JIT + Automated Latency Checker + Cert Minting
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                4-Pillar Rubric + Production Edge App Deployment
              </td>
              <td class="py-3.5 px-4 text-amber-300 font-semibold">
                15-Min Live Capstone Defense + Peer Code Reviews
              </td>
              <td class="py-3.5 px-4 text-emerald-400 font-bold">
                High-standard talent verification
              </td>
            </tr>

            <tr class="hover:bg-slate-800/30">
              <td class="py-3.5 px-4 font-bold text-purple-300">
                <span>4. Certified ➡️ Contractor</span>
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                Verified Talent Directory + Client Match Portal + SLA Telemetry
              </td>
              <td class="py-3.5 px-4 text-slate-300">
                Scoping Templates + Milestone Escrow + QA Gateways
              </td>
              <td class="py-3.5 px-4 text-amber-300 font-semibold">
                Client Matchmaking by Rifat + Senior Pairing
              </td>
              <td class="py-3.5 px-4 text-emerald-400 font-bold">
                Real revenue generation & ecosystem loyalty
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 📋 Facilitator Toolkit: Copy-and-Paste Action Scripts -->
    <div class="glass-card rounded-2xl p-6 sm:p-8 mb-10 border border-slate-800">
      <div class="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xl">
            📋
          </div>
          <div>
            <h2 class="text-xl font-bold text-white">Community Facilitator Toolkit & Scripts</h2>
            <p class="text-xs text-slate-400">Battle-tested templates for Rifat Erdem Sahin & Community Mentors to maintain momentum</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <!-- Script 1: Welcome DM -->
        <div class="bg-slate-950/80 p-5 rounded-xl border border-slate-800 relative">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-brand-400 uppercase">Template 1: JIT Welcome DM (Hour 0)</span>
            <button onclick="copyText('script1')" class="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded border border-slate-700 transition-colors">
              📋 Copy
            </button>
          </div>
          <pre id="script1" class="text-xs text-slate-300 font-mono whitespace-pre-wrap bg-slate-900/90 p-3.5 rounded-lg border border-slate-800 leading-relaxed">Hey {{firstName}}! 🚀 Welcome to Delivery Pilot!

I'm Rifat Erdem Sahin, founder of the group.

To get the most out of this community with zero overwhelm, here is your 3-step kickoff for Day 1:
1. Head over to #intros and introduce yourself with what you're looking to build.
2. Open Classroom 👉 "Module 0: Fast-Track Setup" (takes &lt; 15 mins).
3. If you get stuck on anything, drop a message in #help-desk and I'll jump in!

Excited to have you on board. Let's ship!</pre>
        </div>

        <!-- Script 2: 48h Inactivity Nudge -->
        <div class="bg-slate-950/80 p-5 rounded-xl border border-slate-800 relative">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-amber-400 uppercase">Template 2: 48h Inactivity Nudge</span>
            <button onclick="copyText('script2')" class="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded border border-slate-700 transition-colors">
              📋 Copy
            </button>
          </div>
          <pre id="script2" class="text-xs text-slate-300 font-mono whitespace-pre-wrap bg-slate-900/90 p-3.5 rounded-lg border border-slate-800 leading-relaxed">Hey {{firstName}}, hope you're having a great week!

Just checking in—I noticed you haven't had a chance to post your intro or tackle Module 0 yet.

Did you run into any setup hiccups with Cloudflare Workers or Node?

Hit reply and let me know—I'm happy to help you unblock it in 2 minutes so you can get your first edge test green! 🟢</pre>
        </div>

        <!-- Script 3: Monday Sprint Prompt -->
        <div class="bg-slate-950/80 p-5 rounded-xl border border-slate-800 relative">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-indigo-400 uppercase">Template 3: Monday Sprint Kickoff Post</span>
            <button onclick="copyText('script3')" class="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded border border-slate-700 transition-colors">
              📋 Copy
            </button>
          </div>
          <pre id="script3" class="text-xs text-slate-300 font-mono whitespace-pre-wrap bg-slate-900/90 p-3.5 rounded-lg border border-slate-800 leading-relaxed">🚀 [MONDAY SPRINT COMMITMENTS] What are you deploying this week?

Drop a comment below with your 1 main deliverable:
1. What feature or module are you shipping by Friday?
2. What is the biggest technical bottleneck in your way?
3. Do you need a peer code review?

Remember: The Wednesday Live Teardown will review the top 3 submitted sprint projects. Let's make this week count!</pre>
        </div>

        <!-- Script 4: Contractor Client Handover -->
        <div class="bg-slate-950/80 p-5 rounded-xl border border-slate-800 relative">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-purple-400 uppercase">Template 4: Capstone Pass & Contractor Invite</span>
            <button onclick="copyText('script4')" class="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded border border-slate-700 transition-colors">
              📋 Copy
            </button>
          </div>
          <pre id="script4" class="text-xs text-slate-300 font-mono whitespace-pre-wrap bg-slate-900/90 p-3.5 rounded-lg border border-slate-800 leading-relaxed">🎉 CONGRATULATIONS {{firstName}}! 

Your Capstone Project has passed the Delivery Pilot Architecture & Security Audit with flying colors! 🛡️

Here is what happens next:
1. Your verified digital badge is live on our Edge Directory.
2. You now have access to the #contractor-lounge channel.
3. You are eligible for client project matchmaking and paid sprint mentorship.

Book your 1-on-1 Contractor Briefing with Rifat here: [Link]</pre>
        </div>

      </div>
    </div>

    <!-- 📊 Interactive Community Health Self-Assessment -->
    <div class="glass-card rounded-2xl p-6 sm:p-8 mb-8 border border-emerald-500/30 bg-gradient-to-br from-slate-950 via-emerald-950/20 to-slate-900">
      <div class="flex items-center justify-between flex-wrap gap-4 mb-4">
        <div>
          <div class="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Self-Assessment Tool</div>
          <h2 class="text-xl font-bold text-white">Evaluate Your Community System Health</h2>
          <p class="text-xs text-slate-300">Check each capability below to measure your community operational readiness score:</p>
        </div>
        <div class="px-4 py-2 bg-slate-900 rounded-xl border border-slate-800 text-right">
          <div class="text-xs text-slate-400">System Readiness</div>
          <div id="readinessScore" class="text-2xl font-extrabold text-emerald-400 font-mono">100%</div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2" id="checklistContainer">
        <label class="flex items-center space-x-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 cursor-pointer hover:border-emerald-500/40 transition-colors">
          <input type="checkbox" checked onchange="updateScore()" class="w-4 h-4 text-emerald-500 rounded border-slate-700 bg-slate-900 focus:ring-emerald-500">
          <span class="text-slate-200">1. Automated JIT Welcome DM on Skool webhook trigger</span>
        </label>

        <label class="flex items-center space-x-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 cursor-pointer hover:border-emerald-500/40 transition-colors">
          <input type="checkbox" checked onchange="updateScore()" class="w-4 h-4 text-emerald-500 rounded border-slate-700 bg-slate-900 focus:ring-emerald-500">
          <span class="text-slate-200">2. Single &lt; 15-min Quickstart Sprint (Module 0)</span>
        </label>

        <label class="flex items-center space-x-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 cursor-pointer hover:border-emerald-500/40 transition-colors">
          <input type="checkbox" checked onchange="updateScore()" class="w-4 h-4 text-emerald-500 rounded border-slate-700 bg-slate-900 focus:ring-emerald-500">
          <span class="text-slate-200">3. Welcoming squad SLA response time &lt; 4 hours</span>
        </label>

        <label class="flex items-center space-x-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 cursor-pointer hover:border-emerald-500/40 transition-colors">
          <input type="checkbox" checked onchange="updateScore()" class="w-4 h-4 text-emerald-500 rounded border-slate-700 bg-slate-900 focus:ring-emerald-500">
          <span class="text-slate-200">4. Monday Commitments &amp; Friday Win Showcase Cadence</span>
        </label>

        <label class="flex items-center space-x-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 cursor-pointer hover:border-emerald-500/40 transition-colors">
          <input type="checkbox" checked onchange="updateScore()" class="w-4 h-4 text-emerald-500 rounded border-slate-700 bg-slate-900 focus:ring-emerald-500">
          <span class="text-slate-200">5. Wednesday Live Edge Teardown &amp; Office Hours with Rifat</span>
        </label>

        <label class="flex items-center space-x-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 cursor-pointer hover:border-emerald-500/40 transition-colors">
          <input type="checkbox" checked onchange="updateScore()" class="w-4 h-4 text-emerald-500 rounded border-slate-700 bg-slate-900 focus:ring-emerald-500">
          <span class="text-slate-200">6. Rigorous 4-Pillar Capstone Certification Defense</span>
        </label>

        <label class="flex items-center space-x-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 cursor-pointer hover:border-emerald-500/40 transition-colors">
          <input type="checkbox" checked onchange="updateScore()" class="w-4 h-4 text-emerald-500 rounded border-slate-700 bg-slate-900 focus:ring-emerald-500">
          <span class="text-slate-200">7. Verified Public Edge Contractor Directory &amp; Badge</span>
        </label>

        <label class="flex items-center space-x-3 p-3 bg-slate-950/80 rounded-xl border border-slate-800 cursor-pointer hover:border-emerald-500/40 transition-colors">
          <input type="checkbox" checked onchange="updateScore()" class="w-4 h-4 text-emerald-500 rounded border-slate-700 bg-slate-900 focus:ring-emerald-500">
          <span class="text-slate-200">8. Paid Client Matchmaking &amp; Mentor Bounty Pipeline</span>
        </label>
      </div>
    </div>

    <!-- ⚡ Quick Jump Action Banner -->
    <div class="glass-card rounded-2xl p-6 border border-brand-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/60">
      <div>
        <h3 class="text-base font-bold text-white">Ready to trigger a push update or review permissions?</h3>
        <p class="text-xs text-slate-400">Coordinated with Skool Delivery Pilot community</p>
      </div>
      <div class="flex items-center space-x-3">
        <a href="/push" class="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold rounded-xl transition-all shadow">
          📢 Push Coordinator
        </a>
        <a href="/permissions" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all">
          👑 Admin Capabilities
        </a>
      </div>
    </div>

    <!-- 📜 Page Scripts -->
    <script>
      function switchStage(stageNum) {
        // Hide all stage panes
        for (let i = 1; i <= 5; i++) {
          const pane = document.getElementById('stageContent' + i);
          const btn = document.getElementById('tabBtn' + i);
          if (pane) pane.classList.add('hidden');
          if (btn) {
            btn.className = 'whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-all';
          }
        }
        
        // Show selected pane
        const activePane = document.getElementById('stageContent' + stageNum);
        const activeBtn = document.getElementById('tabBtn' + stageNum);
        if (activePane) activePane.classList.remove('hidden');
        if (activeBtn) {
          activeBtn.className = 'whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-bold transition-all bg-brand-600 text-white shadow';
        }
      }

      function copyText(elementId) {
        const text = document.getElementById(elementId).innerText;
        navigator.clipboard.writeText(text).then(() => {
          alert('✅ Script copied to clipboard!');
        });
      }

      function updateScore() {
        const checkboxes = document.querySelectorAll('#checklistContainer input[type="checkbox"]');
        let checkedCount = 0;
        checkboxes.forEach(cb => {
          if (cb.checked) checkedCount++;
        });
        const pct = Math.round((checkedCount / checkboxes.length) * 100);
        const scoreEl = document.getElementById('readinessScore');
        if (scoreEl) {
          scoreEl.innerText = pct + '%';
          if (pct === 100) {
            scoreEl.className = 'text-2xl font-extrabold text-emerald-400 font-mono';
          } else if (pct >= 60) {
            scoreEl.className = 'text-2xl font-extrabold text-amber-400 font-mono';
          } else {
            scoreEl.className = 'text-2xl font-extrabold text-rose-400 font-mono';
          }
        }
      }
    </script>
  `;
}
