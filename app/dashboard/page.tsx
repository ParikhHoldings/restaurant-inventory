import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ChefHat, Package, BookOpen, BarChart3, AlertTriangle, ArrowRight } from "lucide-react";

export default async function Dashboard() {
  const { userId } = await auth();
  if (!userId) redirect("/auth/sign-in");
  const user = await currentUser();
  const firstName = user?.firstName || "Chef";
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center"><ChefHat className="w-4 h-4 text-white" /></div>
            <span className="font-bold text-gray-900">MenuCost</span>
          </div>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/inventory" className="text-gray-600 hover:text-gray-900 flex items-center gap-1"><Package className="w-4 h-4" />Inventory</Link>
            <Link href="/recipes" className="text-gray-600 hover:text-gray-900 flex items-center gap-1"><BookOpen className="w-4 h-4" />Recipes</Link>
            <Link href="/reports" className="text-gray-600 hover:text-gray-900 flex items-center gap-1"><BarChart3 className="w-4 h-4" />Reports</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Hey {firstName} 👋</h1>
          <p className="text-gray-600 mt-1">Your food cost dashboard.</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Overall Food Cost", value: "—%", sub: "Target: 30%", icon: <BarChart3 className="w-5 h-5 text-amber-600" /> },
            { label: "Ingredients Tracked", value: "0", sub: "Add your first", icon: <Package className="w-5 h-5 text-blue-600" /> },
            { label: "Recipes Costed", value: "0", sub: "Add your first", icon: <BookOpen className="w-5 h-5 text-green-600" /> },
          ].map((s) => (
            <div key={s.label} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3"><span className="text-sm text-gray-500">{s.label}</span>{s.icon}</div>
              <div className="text-3xl font-bold text-gray-900">{s.value}</div>
              <div className="text-xs text-gray-400 mt-1">{s.sub}</div>
            </div>
          ))}
        </div>
        <div className="bg-amber-600 rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-2">Add your first ingredient to get started</h2>
              <p className="text-amber-200 text-sm">Once you have ingredients, you can build recipes and see real food cost percentages.</p>
            </div>
            <Link href="/inventory" className="shrink-0 inline-flex items-center gap-2 bg-white text-amber-700 px-6 py-3 rounded-xl font-semibold hover:bg-amber-50">
              Add Ingredient <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800"><strong>Food cost alert</strong> — You&apos;re on the free plan (50 ingredients, 5 recipes). <Link href="/billing" className="underline">Upgrade to Solo</Link> for unlimited tracking + alerts.</p>
        </div>
      </main>
    </div>
  );
}
