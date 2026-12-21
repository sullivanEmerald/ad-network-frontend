import { Activity, BarChart3, Megaphone, Wallet } from "lucide-react";
import { useStore } from "@/store/store";
import { useShallow } from "zustand/react/shallow";

export function DashboardCharts() {
    const { advetiserDashboardMetrics } = useStore(useShallow((state) => ({
        advetiserDashboardMetrics: state.advetiserDashboardMetrics,
    })));
    const totalCampaigns = advetiserDashboardMetrics?.totalCampaigns ?? 0;
    const activeCampaigns = advetiserDashboardMetrics?.totalActiveCampaigns ?? 0;
    const totalClicks = advetiserDashboardMetrics?.totalClicks ?? 0;
    const ctr = advetiserDashboardMetrics?.ctr ?? 0;
    const totalCampaignBudget = advetiserDashboardMetrics?.totalCampaignBudget ?? 0;
    const deliveryMetrics = [
        { label: "Clicks", value: totalClicks, display: totalClicks.toLocaleString(), color: "bg-primary" },
    ];
    const otherCampaigns = Math.max(totalCampaigns - activeCampaigns, 0);
    const activeRatio = totalCampaigns > 0
        ? Math.min(activeCampaigns / totalCampaigns, 1)
        : 0;
    const maxDeliveryValue = Math.max(...deliveryMetrics.map((metric) => metric.value), 1);
    const circumference = 2 * Math.PI * 48;

    return (
        <section aria-label="Campaign analytics" className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <article className="overflow-hidden rounded-2xl border bg-white shadow-sm">
                <div className="flex items-start justify-between border-b px-5 py-4 sm:px-6">
                    <div>
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Megaphone className="size-4" />
                            </span>
                            Campaign overview
                        </div>
                        <h2 className="mt-3 text-lg font-semibold tracking-tight">Your campaign portfolio</h2>
                        <p className="mt-1 text-sm text-muted-foreground">A snapshot of your campaign status.</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">Live summary</span>
                </div>

                <div className="flex flex-col items-center gap-7 px-5 py-6 sm:flex-row sm:justify-center sm:gap-10 sm:px-6">
                    <div className="relative size-40 shrink-0" role="img" aria-label={`${activeCampaigns} active campaigns out of ${totalCampaigns} total`}>
                        <svg viewBox="0 0 120 120" className="size-full -rotate-90">
                            <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" strokeWidth="12" className="text-slate-100" />
                            {totalCampaigns > 0 && (
                                <circle
                                    cx="60"
                                    cy="60"
                                    r="48"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="12"
                                    strokeLinecap="round"
                                    strokeDasharray={`${circumference * activeRatio} ${circumference}`}
                                    className="text-primary transition-all duration-500"
                                />
                            )}
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-semibold tracking-tight">{totalCampaigns}</span>
                            <span className="text-xs text-muted-foreground">total campaigns</span>
                        </div>
                    </div>

                    <div className="w-full max-w-xs space-y-5">
                        <div className="flex items-center justify-between gap-6">
                            <div className="flex items-center gap-2.5">
                                <span className="size-2.5 rounded-full bg-primary" />
                                <span className="text-sm text-muted-foreground">Active campaigns</span>
                            </div>
                            <span className="text-sm font-semibold">{activeCampaigns}</span>
                        </div>
                        <div className="flex items-center justify-between gap-6">
                            <div className="flex items-center gap-2.5">
                                <span className="size-2.5 rounded-full bg-slate-200" />
                                <span className="text-sm text-muted-foreground">Other campaigns</span>
                            </div>
                            <span className="text-sm font-semibold">{otherCampaigns}</span>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3.5">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Active share</span>
                                <span className="font-semibold">{Math.round(activeRatio * 100)}%</span>
                            </div>
                            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-200">
                                <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${activeRatio * 100}%` }} />
                            </div>
                        </div>
                    </div>
                </div>
            </article>

            <article className="overflow-hidden rounded-2xl border bg-white shadow-sm">
                <div className="flex items-start justify-between border-b px-5 py-4 sm:px-6">
                    <div>
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <span className="flex size-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                                <Activity className="size-4" />
                            </span>
                            Delivery performance
                        </div>
                        <h2 className="mt-3 text-lg font-semibold tracking-tight">Engagement at a glance</h2>
                        <p className="mt-1 text-sm text-muted-foreground">Clicks recorded across your campaigns.</p>
                    </div>
                    <span className="flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
                        <Wallet className="size-3.5" />
                        ${totalCampaignBudget.toLocaleString("en-US", { minimumFractionDigits: 2 })} budget
                    </span>
                </div>

                <div className="px-5 py-5 sm:px-6">
                    <div className="relative overflow-hidden rounded-xl border border-dashed bg-slate-50/70 px-4 pb-4 pt-5">
                        <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
                            <div className="flex h-full flex-col justify-between py-6">
                                <span className="border-t border-slate-200" />
                                <span className="border-t border-slate-200" />
                                <span className="border-t border-slate-200" />
                                <span className="border-t border-slate-300" />
                            </div>
                        </div>
                        <div className="relative flex h-36 items-end justify-around gap-6 px-3">
                            {deliveryMetrics.map((metric) => (
                                <div key={metric.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                                    <span className="text-sm font-semibold text-slate-700">{metric.display}</span>
                                    <div className="flex h-20 w-full items-end justify-center">
                                        <div
                                            className={`w-12 min-h-1 rounded-t-lg ${metric.color} ${metric.value === 0 ? "opacity-35" : ""}`}
                                            style={{ height: `${(metric.value / maxDeliveryValue) * 100}%` }}
                                            role="img"
                                            aria-label={`${metric.label}: ${metric.display}`}
                                        />
                                    </div>
                                    <span className="text-xs font-medium text-muted-foreground">{metric.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                        <div className="rounded-xl border p-3.5">
                            <p className="text-xs text-muted-foreground">Click-through rate</p>
                            <p className="mt-1 text-lg font-semibold">{ctr.toLocaleString("en-US", { maximumFractionDigits: 2 })}%</p>
                        </div>
                        <div className="rounded-xl border p-3.5">
                            <p className="text-xs text-muted-foreground">Total campaign budget</p>
                            <p className="mt-1 text-lg font-semibold">${totalCampaignBudget.toLocaleString("en-US")}</p>
                        </div>
                    </div>
                    {deliveryMetrics.every((metric) => metric.value === 0) && (
                        <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                            <BarChart3 className="size-3.5" />
                            <p>Delivery metrics will appear here as your campaigns serve.</p>
                        </div>
                    )}
                </div>
            </article>
        </section>
    );
}
