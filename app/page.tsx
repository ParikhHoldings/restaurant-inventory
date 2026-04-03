import Link from "next/link";
import { CheckCircle, ChefHat, TrendingDown, BarChart3, Package, AlertTriangle, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center">
              <ChefHat className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">MenuCost</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-gray-600 hover:text-gray-900 text-sm">Features</Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900 text-sm">Pricing</Link>
            <Link href="/auth/sign-in" className="text-gray-600 hover:text-gray-900 text-sm">Sign In</Link>
            <Link href="/auth/sign-up" className="bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700">Start Free</Link>
          </div>
        </div>
      </nav>

      <section className="py-24 px-4 bg-gradient-to-br from-amber-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
            <AlertTriangle className="w-4 h-4" />
            Stop guessing your food cost
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Know your food cost<br />
            <span className="text-amber-600">to the penny</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Track ingredients, cost every recipe, and see your real food cost percentage in real time. A $500K restaurant that drops food cost from 35% to 32% saves $15,000/year. MenuCost pays for itself in the first week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up" className="bg-amber-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-amber-700 transition-colors flex items-center gap-2 justify-center">
              Start Free — No Credit Card <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#pricing" className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:border-gray-300 transition-colors">
              See Pricing
            </Link>
          </div>
          <p className="text-sm text-gray-500 mt-4">Free plan forever · Upgrade when you need more</p>
        </div>
      </section>

      <section className="py-12 bg-amber-800">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "660K+", label: "US Restaurants" },
            { value: "28-35%", label: "Avg Food Cost" },
            { value: "$15K/yr", label: "Avg savings at 3% improvement" },
            { value: "$49/mo", label: "MenuCost price" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-bold text-amber-300">{s.value}</div>
              <div className="text-sm text-amber-200 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">The food cost trap most owners don&apos;t see</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-red-100">
              <h3 className="font-semibold text-gray-900 mb-3">❌ Without MenuCost</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {["Your burger costs $3.50 in food. Or maybe $4.80. You don't actually know.", "Sales up 15% this month but profits barely moved. You don't know why.", "Chef used $600 in premium beef last week. You noticed on the P&L — two weeks later.", "You price a new menu item at $18. Your food cost on it is 42%. It's slowly killing you.", "Switching a supplier saved $0.40/lb on chicken. You don't know if it moved the needle."].map((p, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-red-400">✗</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 border border-green-100">
              <h3 className="font-semibold text-gray-900 mb-3">✅ With MenuCost</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {["Your burger costs exactly $3.82. Priced at $14, that's a 27.3% food cost.", "Sales up 15% but food cost also up — MenuCost shows beef prices rose 12% last month.", "Daily ingredient usage logged. Chef accountability built in.", "New menu item shows 38% food cost before you add it to the menu.", "Supplier switch modeled instantly — $0.40/lb × 200 lbs/week = $4,160/year savings."].map((p, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-green-500">✓</span>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything a single-location restaurant needs</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Package className="w-6 h-6 text-amber-600" />, title: "Ingredient Tracker", desc: "Log all ingredients with unit prices, pack sizes, and suppliers. Update prices when they change — recipe costs update automatically." },
              { icon: <ChefHat className="w-6 h-6 text-amber-600" />, title: "Recipe Costing", desc: "Build recipes from ingredients. MenuCost calculates exact food cost per serving. Add your menu price — see food cost % instantly." },
              { icon: <BarChart3 className="w-6 h-6 text-amber-600" />, title: "Food Cost Dashboard", desc: "Real-time food cost % by item, by category, and overall. At a glance: what's bleeding margin and what's performing well." },
              { icon: <TrendingDown className="w-6 h-6 text-amber-600" />, title: "Cost Alerts", desc: "Set a target food cost %. MenuCost alerts you when actual cost drifts above your target — before it shows up on the P&L." },
              { icon: <AlertTriangle className="w-6 h-6 text-amber-600" />, title: "Waste Log", desc: "Log waste and spoilage. See actual vs theoretical food cost. The gap shows exactly where money is leaking." },
              { icon: <BarChart3 className="w-6 h-6 text-amber-600" />, title: "Monthly Reports", desc: "Month-end food cost report: cost by category, ingredient price trends, waste summary, and top performing menu items." },
            ].map((f) => (
              <div key={f.title} className="p-6 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Pricing</h2>
          <p className="text-gray-600 mb-12">Drop food cost 1-2% and MenuCost pays for itself 10× over.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Free", price: "$0", period: "forever", limit: "50 ingredients, 5 recipes", features: ["Ingredient tracking", "Recipe costing", "Monthly food cost report", "No alerts, no waste log"], cta: "Start Free", hi: false },
              { name: "Solo", price: "$49", period: "per month", limit: "1 location, unlimited", features: ["Unlimited ingredients + recipes", "Daily inventory tracking", "Food cost alerts", "Waste log", "Weekly reports", "Supplier price tracking"], cta: "Start Free Trial", hi: true },
              { name: "Multi", price: "$99", period: "per month", limit: "2-3 locations", features: ["Everything in Solo", "Multi-location support", "Separate inventory per location", "Consolidated P&L view", "Team access"], cta: "Start Free Trial", hi: false },
            ].map((plan) => (
              <div key={plan.name} className={`p-8 rounded-2xl border ${plan.hi ? "border-amber-500 bg-amber-600 shadow-lg scale-105" : "border-gray-200 bg-white"}`}>
                <div className={`text-sm font-semibold mb-2 ${plan.hi ? "text-amber-200" : "text-gray-500"}`}>{plan.name}</div>
                <div className={`text-4xl font-bold mb-1 ${plan.hi ? "text-white" : "text-gray-900"}`}>{plan.price}</div>
                <div className={`text-sm mb-1 ${plan.hi ? "text-amber-200" : "text-gray-500"}`}>{plan.period}</div>
                <div className={`text-xs font-medium mb-5 ${plan.hi ? "text-amber-200" : "text-amber-700"}`}>{plan.limit}</div>
                <ul className="space-y-3 mb-8 text-left">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${plan.hi ? "text-amber-200" : "text-green-500"}`} />
                      <span className={`text-sm ${plan.hi ? "text-amber-100" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth/sign-up" className={`block text-center py-3 rounded-xl font-semibold ${plan.hi ? "bg-white text-amber-700 hover:bg-amber-50" : "bg-gray-900 text-white hover:bg-gray-800"}`}>{plan.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-amber-700">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Start knowing your food cost today</h2>
          <p className="text-amber-200 mb-8">Free plan forever. No credit card required.</p>
          <Link href="/auth/sign-up" className="inline-flex items-center gap-2 bg-white text-amber-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-amber-50">
            Start Free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-amber-600 rounded flex items-center justify-center"><ChefHat className="w-3 h-3 text-white" /></div>
            <span className="text-white font-semibold">MenuCost</span>
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="#features" className="hover:text-white">Features</Link>
            <Link href="#pricing" className="hover:text-white">Pricing</Link>
            <Link href="/auth/sign-up" className="hover:text-white">Start Free</Link>
          </div>
          <div className="text-sm">© 2026 MenuCost. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
