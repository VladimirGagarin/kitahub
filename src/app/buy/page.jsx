"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  ShoppingCart, Sparkles, Lock, ExternalLink, TrendingUp, Package,
  CheckCircle, LayoutGrid, List, Search, X, FileText, Trophy,
} from "lucide-react";
import { Suspense } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import AuthOverlay from "@/components/ui/AuthOverlay";
import ConfirmPurchase from "@/components/algorithm/ConfirmPurchase";
import PriceTag from "@/components/algorithm/PriceTag";
import RequestAlgorithmForm from "@/components/dashboard/RequestAlgorithmForm";
import { getMyDashboard } from "@/app/actions";
import { generatedAlgorithms } from "@/data/algorithms/generated";
import { knownAlgorithms } from "@/data/algorithms/known";

const ALL_ALGORITHMS = [...generatedAlgorithms, ...knownAlgorithms];
const EMPTY_DASHBOARD = { purchases: [], requests: [], topStats: [] };

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
        </div>
      </div>
    </div>
  );
}

function AlgorithmMeta({ algo }) {
  const count = algo.purchaseCount ?? algo.purchasedTimes ?? 0;
  const visibility = algo.visibility || "public";
  const audience = algo.madeTo || algo.madeFor || "fyp";

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-gray-400 dark:text-gray-600">
      <span className={visibility === "private" ? "text-amber-500" : ""}>{visibility}</span>
      <span>·</span>
      <span>madeFor: {audience}</span>
      {count > 0 && (
        <span className="inline-flex items-center gap-1 text-kitahub-gold">
          <Trophy className="w-3 h-3" /> {count} bought
        </span>
      )}
    </div>
  );
}

function MarketItem({
  algo, purchased, view, onBuy,
}) {
  const isGenerated = algo.source === "generated";
  const isOwned = purchased?.includes(algo.slug);
  const detailHref = isGenerated
    ? `/algorithms/generated/${algo.slug}`
    : `/algorithms/known/${algo.slug}`;

  if (view === "grid") {
    return (
      <div className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-kitahub-gold/40 hover:shadow-lg transition-all flex flex-col overflow-hidden">
        <div className="p-5 flex-1">
          <div className="flex items-center justify-between mb-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isGenerated
                  ? "bg-purple-100 dark:bg-purple-900/30"
                  : "bg-kitahub-navy/10 dark:bg-kitahub-gold/10"
              }`}
            >
              {isGenerated ? (
                <Sparkles className="w-5 h-5 text-purple-500" />
              ) : (
                <Package className="w-5 h-5 text-kitahub-navy dark:text-kitahub-gold" />
              )}
            </div>
            <PriceTag price={algo.price} isGenerated={isGenerated} />
          </div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
              {algo.name}
            </h3>
            {isOwned ? (
              <span className="px-1.5 py-0.5 text-[9px] font-bold bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded flex items-center gap-0.5 shrink-0">
                <CheckCircle className="w-2.5 h-2.5" /> OWNED
              </span>
            ) : (
              <span className="px-1.5 py-0.5 text-[9px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded shrink-0">
                {isGenerated ? "AI-GENERATED" : "CUSTOMIZED"}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
            {algo.description}
          </p>
          <p className="text-[11px] text-gray-400 dark:text-gray-600">
            {algo.category} · {algo.difficulty}
          </p>
          <div className="mt-2"><AlgorithmMeta algo={algo} /></div>
        </div>
        <div className="px-5 py-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-2">
          <button
            onClick={() => onBuy(algo)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
              isOwned
                ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                : "bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 hover:opacity-90"
            }`}
          >
            {isOwned ? <CheckCircle className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
            {isOwned ? "Owned" : "Buy"} — ${algo.price}
          </button>
          <Link
            href={detailHref}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title="View details"
          >
            <ExternalLink className="w-4 h-4 text-gray-400" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-kitahub-gold/40 transition-colors">
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
          isGenerated
            ? "bg-purple-100 dark:bg-purple-900/30"
            : "bg-kitahub-navy/10 dark:bg-kitahub-gold/10"
        }`}
      >
        {isGenerated ? (
          <Sparkles className="w-5 h-5 text-purple-500" />
        ) : (
          <Package className="w-5 h-5 text-kitahub-navy dark:text-kitahub-gold" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white truncate">{algo.name}</h3>
          {isOwned ? (
            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded flex items-center gap-0.5 shrink-0">
              <CheckCircle className="w-2.5 h-2.5" /> OWNED
            </span>
          ) : (
            <PriceTag price={algo.price} isGenerated={isGenerated} size="sm" />
          )}
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
          {algo.category} · {algo.difficulty}
        </p>
        <AlgorithmMeta algo={algo} />
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {isOwned && (
          <span className="text-sm font-black text-gray-900 dark:text-white w-14 text-right mr-2">
            ${algo.price}
          </span>
        )}
        <Link
          href={detailHref}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="View details"
        >
          <ExternalLink className="w-4 h-4 text-gray-400" />
        </Link>
        <button
          onClick={() => onBuy(algo)}
          className={`p-2 rounded-lg transition-colors ${
            isOwned
              ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
              : "bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 hover:opacity-90"
          }`}
          title={isOwned ? "Owned" : `Buy for $${algo.price}`}
        >
          {isOwned ? <CheckCircle className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

function MarketSection({ title, subtitle, icon: Icon, items, purchased, view, onBuy }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-kitahub-navy/10 dark:bg-kitahub-gold/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-kitahub-navy dark:text-kitahub-gold" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">{subtitle}</p>
          </div>
        </div>
        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
          {items.filter((a) => purchased?.includes(a.slug)).length}/{items.length} owned
        </span>
      </div>
      <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-2"}>
        {items.map((algo) => (
          <MarketItem key={algo.slug} algo={algo} purchased={purchased} view={view} onBuy={onBuy} />
        ))}
      </div>
    </div>
  );
}

function MarketContent() {
  const router = useRouter();
  const { data: session, status, update } = useSession();
  const user = session?.user;
  const searchParams = useSearchParams();
  const buyParam = searchParams.get("buying") || searchParams.get("sale");
  const [showAuth, setShowAuth] = useState(false);
  const [view, setView] = useState("grid");
  const [tabs, setTabs] = useState("all"); // all | generated | known
  const [priceFilter, setPriceFilter] = useState("all"); // all | low | high
  const [query, setQuery] = useState("");
  const [confirmOverride, setConfirmOverride] = useState(null);
  const [dismissedBuyParam, setDismissedBuyParam] = useState(null);
  const [dashboard, setDashboard] = useState(EMPTY_DASHBOARD);

  const statsMap = useMemo(
    () => Object.fromEntries((dashboard.topStats || []).map((s) => [s.slug, s])),
    [dashboard.topStats]
  );
  const allAlgorithmsMerged = useMemo(
    () => ALL_ALGORITHMS.map((a) => ({ ...a, ...(statsMap[a.slug] || {}) })),
    [statsMap]
  );
  const topAlgorithms = useMemo(
    () => [...allAlgorithmsMerged]
      .filter((a) => (a.purchaseCount ?? a.purchasedTimes ?? 0) > 0)
      .sort((a, b) => (b.purchaseCount ?? b.purchasedTimes ?? 0) - (a.purchaseCount ?? a.purchasedTimes ?? 0))
      .slice(0, 6),
    [allAlgorithmsMerged]
  );

  const refreshDashboard = () => {
    getMyDashboard().then((res) => {
      if (res?.ok) {
        setDashboard({ purchases: res.purchases || [], requests: res.requests || [], topStats: res.topStats || [] });
      }
    });
  };

  useEffect(() => {
    if (!user) return;
    let active = true;
    getMyDashboard().then((res) => {
      if (active && res?.ok) {
        setDashboard({ purchases: res.purchases || [], requests: res.requests || [], topStats: res.topStats || [] });
      }
    });
    return () => { active = false; };
  }, [user]);

  const queryConfirmSlug = buyParam
    && ALL_ALGORITHMS.some((a) => a.slug === buyParam)
    && dismissedBuyParam !== buyParam
    ? buyParam
    : null;
  const activeConfirmSlug = confirmOverride || queryConfirmSlug;
  const confirmAlgo = allAlgorithmsMerged.find((a) => a.slug === activeConfirmSlug) || null;

  const openConfirm = (algo) => {
    if (!user) {
      setShowAuth(true);
      return;
    }
    setConfirmOverride(algo.slug);
  };

  const closeConfirm = () => {
    setConfirmOverride(null);
    if (buyParam) setDismissedBuyParam(buyParam);
  };

  const handlePurchased = async () => {
    await update();
    refreshDashboard();
    closeConfirm();
    router.refresh();
  };
  const filterByTab = (list) => {
    if (tabs === "generated") return list.filter((a) => a.source === "generated");
    if (tabs === "known") return list.filter((a) => a.source !== "generated");
    return list;
  };

  const filterByPrice = (list) => {
    if (priceFilter === "low") return list.filter((a) => (a.price || 0) < 25);
    if (priceFilter === "high") return list.filter((a) => (a.price || 0) >= 25);
    return list;
  };

  const filterByQuery = (list) => {
    if (!query.trim()) return list;
    const q = query.trim().toLowerCase();
    return list.filter(
      (a) => a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    );
  };

  let filtered = filterByQuery(filterByPrice(filterByTab(allAlgorithmsMerged)));

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-gray-400 dark:text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="w-16 h-16 mb-4 rounded-2xl bg-kitahub-navy/10 dark:bg-kitahub-gold/10 flex items-center justify-center">
            <Lock className="w-8 h-8 text-kitahub-navy dark:text-kitahub-gold" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Sign In Required</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-sm">
            Sign in to browse the market, purchase algorithms, and manage your unlocks.
          </p>
          <button
            onClick={() => setShowAuth(true)}
            className="px-6 py-2.5 bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Sign In
          </button>
        </div>
        <AuthOverlay open={showAuth} onClose={() => setShowAuth(false)} />
      </>
    );
  }

  const purchased = user.purchased || [];
  const purchasedGenerated = allAlgorithmsMerged.filter((a) => a.source === "generated" && purchased.includes(a.slug));
  const purchasedKnown = allAlgorithmsMerged.filter((a) => a.source !== "generated" && purchased.includes(a.slug));

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {user.image ? (
            <img src={user.image} alt={user.name} className="w-12 h-12 rounded-full" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-kitahub-navy dark:bg-kitahub-gold flex items-center justify-center text-white dark:text-gray-900 text-lg font-bold">
              {user.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "?"}
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Welcome back, {user.name?.split(" ")[0] || "there"}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-kitahub-gold/10 text-kitahub-gold">{user.plan || "Free"}</span>
              <span className="text-xs text-gray-400 dark:text-gray-600">·</span>
              <span className="text-xs text-gray-400 dark:text-gray-500">{user.email}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={Package} label="Total" value={ALL_ALGORITHMS.length} color="bg-kitahub-navy/10 dark:bg-kitahub-gold/10 text-kitahub-navy dark:text-kitahub-gold" />
        <StatCard icon={Sparkles} label="Generated" value={generatedAlgorithms.length} color="bg-purple-100 dark:bg-purple-900/30 text-purple-500" />
        <StatCard icon={CheckCircle} label="Purchased" value={purchased.length} color="bg-green-100 dark:bg-green-900/30 text-green-500" />
        <StatCard icon={TrendingUp} label="Est. Value" value={`$${ALL_ALGORITHMS.reduce((s, a) => s + (a.price || 0), 0)}`} color="bg-amber-100 dark:bg-amber-900/30 text-amber-500" />
      </div>

      {topAlgorithms.length > 0 && (
        <MarketSection
          title="Most Purchased"
          subtitle="Algorithms the community unlocks most often"
          icon={Trophy}
          items={topAlgorithms}
          purchased={purchased}
          view={view}
          onBuy={openConfirm}
        />
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-kitahub-navy/10 dark:bg-kitahub-gold/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-kitahub-navy dark:text-kitahub-gold" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Recent Activity</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">Purchases recorded on your dashboard</p>
            </div>
          </div>
          {dashboard.purchases.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">No purchases recorded yet.</p>
          ) : (
            <div className="space-y-2">
              {dashboard.purchases.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-800">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{item.name}</p>
                    <p className="text-[11px] text-gray-400 dark:text-gray-600">{item.source} · ${item.price}</p>
                  </div>
                  <span className="text-[11px] text-gray-400 dark:text-gray-600 shrink-0">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <RequestAlgorithmForm requests={dashboard.requests} onChanged={refreshDashboard} />
      </div>

      {purchased.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Your Purchases</h2>
            <span className="text-xs text-gray-400 dark:text-gray-600">{purchased.length} unlocked</span>
          </div>
          <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-2"}>
            {[...purchasedGenerated, ...purchasedKnown].map((algo) => (
              <MarketItem key={algo.slug} algo={algo} purchased={purchased} view={view} onBuy={openConfirm} />
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            {[
              { id: "all", label: "All" },
              { id: "generated", label: <><Sparkles className="w-3.5 h-3.5" /> Generated</> },
              { id: "known", label: "Known" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTabs(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 ${
                  tabs === t.id
                    ? "bg-white dark:bg-gray-700 text-kitahub-navy dark:text-kitahub-gold shadow"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300"
          >
            <option value="all">All Prices</option>
            <option value="low">Low Price (&lt; $25)</option>
            <option value="high">High Price ($25+)</option>
          </select>

          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search algorithms..."
              className="w-full pl-9 pr-8 py-2 rounded-xl text-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 placeholder:text-gray-400"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-2 top-1/2 -translate-y-1/2 p-1">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>

          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1 ml-auto">
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-lg transition-colors ${view === "grid" ? "bg-white dark:bg-gray-700 text-kitahub-navy dark:text-kitahub-gold shadow" : "text-gray-500 dark:text-gray-400"}`}
              title="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 rounded-lg transition-colors ${view === "list" ? "bg-white dark:bg-gray-700 text-kitahub-navy dark:text-kitahub-gold shadow" : "text-gray-500 dark:text-gray-400"}`}
              title="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-10">
          {(tabs === "all" || tabs === "generated") && (
            <MarketSection
              title="Generated Algorithms"
              subtitle="AI-created innovations, tailored to suit your data"
              icon={Sparkles}
              items={
                tabs === "all"
                  ? filterByPrice(filterByQuery(generatedAlgorithms.map(a=>({ ...a, ...(statsMap[a.slug]||{}) }))))
                  : filterByPrice(filterByQuery(generatedAlgorithms.map(a=>({ ...a, ...(statsMap[a.slug]||{}) }))))
              }
              purchased={purchased}
              view={view}
              onBuy={openConfirm}
            />
          )}
          {(tabs === "all" || tabs === "known") && (
            <MarketSection
              title="Known Algorithms"
              subtitle="You know them — we customize & modify them for your needs"
              icon={Package}
              items={filterByPrice(filterByQuery(knownAlgorithms.map(a=>({ ...a, ...(statsMap[a.slug]||{}) }))))}
              purchased={purchased}
              view={view}
              onBuy={openConfirm}
            />
          )}
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 dark:text-gray-400 text-lg">No algorithms match your filters.</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmPurchase open={!!confirmAlgo} onClose={closeConfirm} algorithm={confirmAlgo} onPurchased={handlePurchased} />
    </div>
  );
}

export default function BuyPage() {
  return (
    <DashboardLayout>
      <Suspense fallback={<div className="text-center py-16">Loading...</div>}>
        <MarketContent />
      </Suspense>
    </DashboardLayout>
  );
}
