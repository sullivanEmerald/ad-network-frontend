"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { WIZARD_STEPS } from "@/lib/schemas/campaign-schema";
import Button from "@/components/common/button";
import { useStore } from "@/store/store";
import { useShallow } from "zustand/react/shallow";
import type { FullCampaignData } from "@/lib/schemas/campaign-schema";
import type { CampaignCreationResponse } from "@/types/campaign";
import { LineLoader } from "../common/lineLoader";
import { toast } from 'sonner'

interface StepFooterProps {
    currentStepId: number;
    onNext: () => boolean;
    data?: Partial<FullCampaignData>;
    onCreate?: (data: Partial<FullCampaignData>) => Promise<CampaignCreationResponse>;
    nextLabel?: string;
}

export function StepFooter({ currentStepId, onNext, data, onCreate, nextLabel = "Next" }: StepFooterProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { campaignId, getCampaignSummary } = useStore(useShallow((state) => ({
        campaignId: state.campaignId,
        getCampaignSummary: state.getCampaignSummary,
    })));

    const currentStep = WIZARD_STEPS.find((step) => step.id === currentStepId);
    const prevStep = WIZARD_STEPS.find((s) => s.id === currentStepId - 1);
    const nextStep = WIZARD_STEPS.find((s) => s.id === currentStepId + 1);

    async function handleBack() {
        if (prevStep) {
            const query = new URLSearchParams();
            const activeCampaignId = searchParams.get("campaignId") ?? campaignId;
            if (activeCampaignId) query.set("campaignId", activeCampaignId);
            const queryString = query.toString();
            router.push(`/organisation/campaign/new${prevStep.path}${queryString ? `?${queryString}` : ""}`);
        }
    }

    async function handleNext() {
        if (isSubmitting) return;
        const valid = onNext();
        if (!valid) return;
        setIsSubmitting(true);
        try {

            if (onCreate && nextStep) {
                const payload = data ?? {};
                const response = await onCreate(payload);
                const savedCampaignId = response.campaignId ?? response.id ?? searchParams.get("campaignId");
                const activeCampaignId = savedCampaignId ? String(savedCampaignId) : null;

                if (!activeCampaignId || !currentStep?.completionKey) {
                    toast.error("Campaign progress could not be verified. Please try again.",);
                    return;
                }

                const summary = await getCampaignSummary(activeCampaignId);
                if (!summary?.campaign.completion[currentStep.completionKey]) {
                    toast.error("This step has not been marked complete by the server.");
                    return;
                }

                router.push(
                    `/organisation/campaign/new${nextStep.path}?campaignId=${encodeURIComponent(activeCampaignId)}`,
                );

            }

        } catch (error) {
            console.error("saving campaign error", error);
            toast.error("Unable to save or verify this step. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="mt-6 flex items-center justify-between  border-ink-100 pt-4">
            {prevStep ? (
                <Button
                    type="button"
                    onClick={handleBack}
                    className="bg-transparent hover:bg-ink-100 hover:bg-primary/10"
                >
                    Back
                </Button>
            ) : (
                <span />
            )}
            <div className="flex items-center gap-2">
                <Button
                    type="button"
                    onClick={handleNext}
                    disabled={isSubmitting}
                    className=""
                >
                    {isSubmitting ? <LineLoader /> : nextLabel}
                </Button>
            </div>

        </div>
    );
}
