"use client";

import { useState } from "react";
import {
  BarChart2,
  Mic,
  TrendingUp,
  Users,
  Zap,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  Star,
  Target,
  MessageSquare,
  Clock,
  Shield,
  Activity,
} from "lucide-react";

const SAMPLE_TRANSCRIPT = `Rep: Hi Sarah, thanks for making time today. I wanted to follow up on our conversation from last week about streamlining your team's reporting process.

Sarah: Sure, though I'll be honest — we've looked at a lot of tools this quarter and I'm not sure we have budget.

Rep: Totally understand. Can I ask — what does your current process look like for monthly reporting? How long does it typically take your team?

Sarah: It's brutal. Probably 3 full days every month. The finance team basically goes dark.

Rep: Three days every month — that's significant. What's the cost of that downtime in terms of other priorities getting pushed?

Sarah: I mean, it's not ideal. We miss a lot. But I don't see how a new tool changes that without a huge implementation cost.

Rep: That's fair. Most of our customers feel that way before they implement. What if I could show you how three companies your size went live in under two weeks and cut reporting time by 70%? Would that be worth 20 minutes to explore?

Sarah: I guess, yeah. What does pricing look like though?

Rep: Let's talk about your specific situation first so I can give you an accurate number — cookie-cutter quotes always miss something. Can you tell me how many people are involved in the reporting process currently?`;

interface ScoreCategory {
  name: string;
  score: number;
  feedback: string;
  icon: React.ReactNode;
}

interface AnalysisResult {
  overallScore: number;
  grade: string;
  summary: string;
  categories: ScoreCategory[];
  strengths: string[];
  improvements: string[];
  nextSteps: string[];
  talkRatio: { rep: number; prospect: number };
}

function ScoreBar({ score, color }: { score: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-sm font-semibold text-slate-700 w-8 text-right">
        {score}
      </span>
    </div>
  );
}

function GradeCircle({ score }: { score: number }) {
  const grade =
    score >= 90
      ? "A+"
      : score >= 85
      ? "A"
      : score >= 80
      ? "A-"
      : score >= 75
      ? "B+"
      : score >= 70
      ? "B"
      : score >= 65
      ? "B-"
      : score >= 60
      ? "C+"
      : "C";
  const color =
    score >= 80
      ? "text-emerald-600"
      : score >= 65
      ? "text-blue-600"
      : "text-amber-600";
  const ring =
    score >= 80
      ? "ring-emerald-200"
      : score >= 65
      ? "ring-blue-200"
      : "ring-amber-200";
  const bg =
    score >= 80
      ? "bg-emerald-50"
      : score >= 65
      ? "bg-blue-50"
      : "bg-amber-50";

  return (
    <div
      className={`w-24 h-24 rounded-full ring-4 ${ring} ${bg} flex flex-col items-center justify-center`}
    >
      <span className={`text-3xl font-bold ${color}`}>{grade}</span>
      <span className="text-xs text-slate-500 font-medium">{score}/100</span>
    </div>
  );
}

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (text?: string) => {
    const content = text || transcript;
    if (!content.trim()) return;

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: content }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Analysis failed");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = () => {
    setTranscript(SAMPLE_TRANSCRIPT);
    handleAnalyze(SAMPLE_TRANSCRIPT);
  };

  const getCategoryColor = (score: number) => {
    if (score >= 80) return "bg-emerald-500";
    if (score >= 65) return "bg-blue-500";
    return "bg-amber-500";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Mic className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-lg">CallCoach</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">
              How it works
            </a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">
              Pricing
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#analyzer"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors hidden md:block"
            >
              Sign in
            </a>
            <a
              href="#analyzer"
              className="text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try free
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
            <Zap className="w-3.5 h-3.5" />
            AI-powered coaching for every rep, every call
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-6 text-balance">
            Turn every sales call<br />
            into a{" "}
            <span className="text-blue-600">coaching moment</span>
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed mb-8 max-w-2xl">
            Paste any call transcript. Get instant AI analysis — talk ratio, objection
            handling scores, discovery quality, and specific coaching tips. No more
            random call reviews. Every rep improves, every week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleDemo}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-blue-700 transition-colors text-base"
            >
              Analyze a sample call
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#analyzer"
              className="inline-flex items-center justify-center gap-2 border border-slate-200 text-slate-700 font-semibold px-6 py-3.5 rounded-xl hover:bg-slate-50 transition-colors text-base"
            >
              Paste your own transcript
            </a>
          </div>
          <div className="flex items-center gap-6 mt-10">
            <div className="flex -space-x-2">
              {["bg-blue-400", "bg-violet-400", "bg-emerald-400", "bg-amber-400"].map(
                (c, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${c} ring-2 ring-white flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {["JT", "MR", "AP", "SL"][i]}
                  </div>
                )
              )}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-500 mt-0.5">
                Loved by 2,400+ sales teams
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-100 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "2,400+", label: "Sales teams" },
            { value: "1.2M+", label: "Calls analyzed" },
            { value: "34%", label: "Avg win rate lift" },
            { value: "< 10s", label: "Analysis time" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Analyzer */}
      <section id="analyzer" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            Analyze a call right now — free
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            No sign-up required. Paste a transcript below and see exactly what coaching
            insights you'd get on every call.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Paste your call transcript
            </label>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder={`Rep: Hi Sarah, thanks for joining today...\nSarah: Sure, though I'll be honest — we've looked at a lot of tools...\nRep: Totally understand. Can I ask — what does your current process look like...`}
              className="w-full h-48 p-4 text-sm text-slate-700 border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-300 font-mono leading-relaxed"
            />
          </div>
          <div className="px-6 pb-6 flex items-center justify-between gap-4 flex-wrap">
            <button
              onClick={handleDemo}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1.5"
            >
              <ChevronRight className="w-4 h-4" />
              Load sample transcript
            </button>
            <button
              onClick={() => handleAnalyze()}
              disabled={loading || !transcript.trim()}
              className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing call...
                </>
              ) : (
                <>
                  <Activity className="w-4 h-4" />
                  Analyze call
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="mt-8 space-y-6">
            {/* Score header */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <GradeCircle score={result.overallScore} />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Call Analysis Complete
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{result.summary}</p>
                </div>
              </div>
            </div>

            {/* Talk ratio */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                Talk Ratio
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-slate-600 w-16">Rep</span>
                  <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all duration-700"
                      style={{ width: `${result.talkRatio.rep}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-slate-700 w-10 text-right">
                    {result.talkRatio.rep}%
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-slate-600 w-16">Prospect</span>
                  <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                      style={{ width: `${result.talkRatio.prospect}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-slate-700 w-10 text-right">
                    {result.talkRatio.prospect}%
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-3">
                Ideal ratio: 40% rep / 60% prospect for discovery calls
              </p>
            </div>

            {/* Category scores */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h4 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-blue-600" />
                Performance by Category
              </h4>
              <div className="space-y-5">
                {result.categories.map((cat) => (
                  <div key={cat.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-slate-700 flex items-center gap-2">
                        {cat.icon}
                        {cat.name}
                      </span>
                    </div>
                    <ScoreBar
                      score={cat.score}
                      color={getCategoryColor(cat.score)}
                    />
                    <p className="text-xs text-slate-500 mt-1.5">{cat.feedback}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Coaching grid */}
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
                <h4 className="font-semibold text-emerald-900 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Strengths
                </h4>
                <ul className="space-y-2">
                  {result.strengths.map((s, i) => (
                    <li key={i} className="text-sm text-emerald-800 flex items-start gap-2">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5">
                <h4 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-amber-600" />
                  Improvements
                </h4>
                <ul className="space-y-2">
                  {result.improvements.map((s, i) => (
                    <li key={i} className="text-sm text-amber-800 flex items-start gap-2">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
                <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-600" />
                  Next Steps
                </h4>
                <ul className="space-y-2">
                  {result.nextSteps.map((s, i) => (
                    <li key={i} className="text-sm text-blue-800 flex items-start gap-2">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-lg">
                  Ready to coach your whole team?
                </p>
                <p className="text-slate-400 text-sm mt-1">
                  Connect your CRM and get every call auto-analyzed. No more manual review.
                </p>
              </div>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
              >
                Start free trial
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </section>

      {/* Features */}
      <section id="features" className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Built for revenue leaders, loved by reps
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              From individual coaching to team-wide performance analytics — everything
              you need to build a consistent, high-performing sales team.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Activity className="w-5 h-5 text-blue-600" />,
                title: "10-dimension scoring",
                description:
                  "Every call scored on opening, rapport, discovery, objection handling, value articulation, closing, and more.",
              },
              {
                icon: <MessageSquare className="w-5 h-5 text-blue-600" />,
                title: "Talk ratio analysis",
                description:
                  "Instantly see who's talking too much. Research shows 43% rep / 57% prospect is the winning ratio.",
              },
              {
                icon: <Users className="w-5 h-5 text-blue-600" />,
                title: "Team leaderboards",
                description:
                  "Compare performance across your team. Identify top performers and replicate what they do differently.",
              },
              {
                icon: <Shield className="w-5 h-5 text-blue-600" />,
                title: "Compliance monitoring",
                description:
                  "Flag calls that miss required disclosures or use language that could create legal risk.",
              },
              {
                icon: <Clock className="w-5 h-5 text-blue-600" />,
                title: "CRM auto-sync",
                description:
                  "Connect to Salesforce or HubSpot. Call scores and coaching notes sync to the deal record automatically.",
              },
              {
                icon: <TrendingUp className="w-5 h-5 text-blue-600" />,
                title: "Progress tracking",
                description:
                  "Track improvement week over week. Celebrate milestones. Make coaching data-driven, not gut-feel.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-white border border-slate-200 rounded-2xl p-6"
              >
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              From call to coaching in under 10 seconds
            </h2>
            <p className="text-slate-500">
              No complex setup. No 6-week onboarding. Just connect and start coaching.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-[calc(33%+1rem)] right-[calc(33%+1rem)] h-px bg-blue-100" />
            {[
              {
                step: "01",
                title: "Connect your recorder",
                desc: "Works with Zoom, Gong, Chorus, Fireflies, or paste any transcript manually.",
              },
              {
                step: "02",
                title: "AI analyzes the call",
                desc: "Our model scores 10 dimensions, extracts key moments, and identifies coaching opportunities.",
              },
              {
                step: "03",
                title: "Reps get personalized coaching",
                desc: "Each rep sees their scores, specific feedback, and exactly what to do differently next time.",
              },
            ].map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                  {step.step}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Pricing that scales with your team
            </h2>
            <p className="text-slate-500">
              Start free. Upgrade when you need team-wide analytics and CRM sync.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Starter",
                price: "$0",
                period: "forever",
                description: "For individuals trying CallCoach",
                features: [
                  "10 call analyses / month",
                  "Basic scoring (5 categories)",
                  "Talk ratio analysis",
                  "Manual transcript input",
                  "Email support",
                ],
                cta: "Start free",
                highlighted: false,
              },
              {
                name: "Growth",
                price: "$39",
                period: "per seat / month",
                description: "For growing sales teams",
                features: [
                  "Unlimited call analyses",
                  "Full scoring (10 categories)",
                  "Team leaderboards",
                  "Zoom & Fireflies integration",
                  "CRM sync (HubSpot, Salesforce)",
                  "Weekly coaching reports",
                  "Priority support",
                ],
                cta: "Start 14-day trial",
                highlighted: true,
              },
              {
                name: "Enterprise",
                price: "$149",
                period: "per seat / month",
                description: "For large revenue teams",
                features: [
                  "Everything in Growth",
                  "Compliance monitoring",
                  "Custom scoring rubrics",
                  "SSO & advanced security",
                  "Dedicated CSM",
                  "API access",
                  "SLA guarantee",
                ],
                cta: "Talk to sales",
                highlighted: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-6 border ${
                  plan.highlighted
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="mb-5">
                  <div
                    className={`text-sm font-medium mb-1 ${
                      plan.highlighted ? "text-blue-200" : "text-slate-500"
                    }`}
                  >
                    {plan.name}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`text-4xl font-bold ${
                        plan.highlighted ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-blue-200" : "text-slate-500"
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={`text-sm mt-1 ${
                      plan.highlighted ? "text-blue-100" : "text-slate-500"
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={`text-sm flex items-start gap-2 ${
                        plan.highlighted ? "text-blue-50" : "text-slate-600"
                      }`}
                    >
                      <CheckCircle
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          plan.highlighted ? "text-blue-200" : "text-emerald-500"
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                    plan.highlighted
                      ? "bg-white text-blue-600 hover:bg-blue-50"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Start coaching smarter today
          </h2>
          <p className="text-lg text-slate-500 mb-8">
            Join 2,400+ sales teams already using CallCoach to build stronger pipelines
            through better calls.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleDemo}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Analyze your first call free
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-slate-400 mt-4">No credit card required.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded-md flex items-center justify-center">
              <Mic className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-slate-900 text-sm">CallCoach</span>
          </div>
          <p className="text-sm text-slate-400">
            © 2026 CallCoach. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-sm text-slate-400">
            <a href="#" className="hover:text-slate-600">Privacy</a>
            <a href="#" className="hover:text-slate-600">Terms</a>
            <a href="#" className="hover:text-slate-600">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
