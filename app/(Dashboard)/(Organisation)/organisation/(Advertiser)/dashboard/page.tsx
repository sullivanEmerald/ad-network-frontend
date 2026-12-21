"use client"
import { useEffect, useState } from "react";
import Link from "next/link";
import type { CampaignDraft } from "@/lib/schemas/campaign-schema";
import CampaignHeader from "@/components/campaign/header";
import Button from "@/components/common/button";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/store";
import SystemLayout from "@/components/campaign/layout";
import BlockLayout from "@/components/campaign/block";
import { StatCard } from "./components/StatCard";
import { DashboardCharts } from "./components/DashboardCharts";
import { TransactionsTable } from "./components/TransactionsTable";
import { useShallow } from "zustand/react/shallow";



export default function CampaignsPage() {
    const { advertiser, getAdvertiser, advetiserDashboardMetrics, getDashboardMetrics } = useStore(useShallow((state) => ({
        advertiser: state.advertiser,
        getAdvertiser: state.getAdvertiser,
        advetiserDashboardMetrics: state.advetiserDashboardMetrics,
        getDashboardMetrics: state.getDashboardMetrics,
        isLoading: state.advertiserState.isfetching,
    })));
    const router = useRouter();

    useEffect(() => {
        void getDashboardMetrics();
    }, []);


    return (
        <div className="">

            <div className="flex items-center justify-between mb-4">
                <CampaignHeader title="Overview" description="Overview of your advertising activity." />
                <Button
                    onClick={() => { router.push("/organisation/campaign/new") }}
                    className=""
                >
                    New campaign
                </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <StatCard title="Total Campaigns" value={advetiserDashboardMetrics?.totalCampaigns} card="totalCampaigns" />
                <StatCard title="Active Campaigns" value={advetiserDashboardMetrics?.totalActiveCampaigns} card="activeCampaigns" />
                <StatCard
                    title="Total Completed Campaigns"
                    value={advetiserDashboardMetrics?.totalCompletedCampaigns}
                    card="totalCompletedCampaigns"
                />
                <StatCard
                    title="Total Running Campaigns"
                    value={advetiserDashboardMetrics?.totalRunningCampaigns}
                    card="totalRunningCampaigns"
                />
                <StatCard
                    title="Total Creatives"
                    value={advetiserDashboardMetrics?.totalCreatives}
                    card="totalCreatives"
                />

                <StatCard
                    title="Total Budget"
                    value={`$${advetiserDashboardMetrics?.totalCampaignBudget.toLocaleString()}`}
                    card="totalSpend"
                />
            </div>
            <DashboardCharts />
            <TransactionsTable />
        </div>
    );
}
