import type { StateCreator } from "zustand";
import type { Store } from "@/types/store";
import { toast } from "sonner";
import { budgetSchema, type BudgetData } from "@/lib/schemas/campaign-schema";
import { updateBudgetRequest } from "@/services/budget";
import { FullCampaignData } from "@/lib/schemas/campaign-schema";


export type BudgetSlice = {
    updateBudget: (campaignId: string, data: Partial<FullCampaignData>) => Promise<{ campaignId: string; budget: BudgetData }>;
    budgetState: {
        isUpdating: boolean;
    };
};

export const createBudgetSlice: StateCreator<Store, [["zustand/immer", never]], [], BudgetSlice> = (set) => ({
    budgetState: {
        isUpdating: false,
    },
    updateBudget: async (campaignId, data) => {
        set((state) => {
            state.budgetState.isUpdating = true;
        });
        try {
            const budget = await updateBudgetRequest(campaignId, data);
            toast.success("Budget updated successfully.");
            return budget;
        } catch (error) {
            console.error("Error updating campaign budget:", error);
            throw error;
        } finally {
            set((state) => {
                state.budgetState.isUpdating = false;
            });
        }
    },
});
