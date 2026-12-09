import axiosInstance from "@/lib/axiosInstance";
import type { BudgetData } from "@/lib/schemas/campaign-schema";
import { FullCampaignData } from "@/lib/schemas/campaign-schema";


export const updateBudgetRequest = async (campaignId: string, data: Partial<FullCampaignData>) => {
    try {
        const response = await axiosInstance.patch(`/campaigns/${campaignId}/budget`, data);
        return response.data;
    } catch (error) {
        console.error("Error updating campaign budget:", error);
        throw error;
    }
};