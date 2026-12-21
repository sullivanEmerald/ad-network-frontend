
export type Advertiser = {
    id: string;
    name: string;
    email: string;
};

export type AdvertiserDashboardMetrics = {
    totalCampaigns: number;
    totalClicks: number;
    ctr: number;
    totalCampaignBudget: number;
    totalActiveCampaigns: number;
    totalCompletedCampaigns: number;
    totalRunningCampaigns: number;
    totalCreatives: number;

};