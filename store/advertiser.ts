import { StateCreator } from "zustand";
import { Store } from "@/types/store";
import { Advertiser, AdvertiserDashboardMetrics } from "@/types/advertiser";
import { createAdvertiser as createAdvertiserRequest, getAdvertiserDashboardMetrics, getAdvertiser as getAdvertiserRequest } from "@/services/advertiser";

export type AdvertiserSlice = {
    advertiser: Advertiser | null;
    advetiserDashboardMetrics: AdvertiserDashboardMetrics | null;
    createAdvertiser: (data: { name: string; email: string }) => Promise<void>;
    getAdvertiser: () => Promise<void>;
    getDashboardMetrics: () => Promise<void>;
    advertiserState: {
        isLoading: boolean;
        isfetching: boolean;
    };

};

export const createAdvertiserSlice: StateCreator<Store, [["zustand/immer", never]], [], AdvertiserSlice> = (set) => ({
    advertiser: null,
    advetiserDashboardMetrics: null,
    advertiserState: {
        isLoading: false,
        isfetching: false,

    },
    createAdvertiser: async (data) => {
        set((state) => {
            state.advertiserState.isLoading = true;
        });

        try {
            await createAdvertiserRequest(data);
        } finally {
            set((state) => {
                state.advertiserState.isLoading = false;
            });
        }
    },
    getAdvertiser: async () => {
        set((state) => {
            state.advertiserState.isLoading = true;
        });

        try {
            const response = await getAdvertiserRequest();
            const advertiser = response?.data?.advertiser ?? response?.advertiser ?? response;
            set((state) => {
                state.advertiser = advertiser;
            });
        } finally {
            set((state) => {
                state.advertiserState.isLoading = false;
            });
        }
    },

    getDashboardMetrics: async () => {
        set((state) => {
            state.advertiserState.isfetching = true;
        });
        try {
            const response = await getAdvertiserDashboardMetrics();
            const metrics = response?.data?.metrics ?? response?.metrics ?? response ?? null;
            set((state) => {
                state.advetiserDashboardMetrics = metrics;
            });
        } finally {
            set((state) => {
                state.advertiserState.isfetching = false;
            });
        }
    }
});
