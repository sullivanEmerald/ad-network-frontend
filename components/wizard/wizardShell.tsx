"use client";

import CampaignHeader from "@/components/campaign/header";
import { WizardStepper } from "@/components/wizard/wizardStepper";
import { useStore } from "@/store/store";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getFirstIncompleteWizardStepId, isWizardStepReachable, WIZARD_STEPS } from "@/lib/schemas/campaign-schema";
import { useShallow } from "zustand/react/shallow";

export function WizardShell({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const campaignId = searchParams.get("campaignId");
    const { campaignReview, getCampaignSummary } = useStore(useShallow((state) => ({
        campaignReview: state.campaignReview,
        getCampaignSummary: state.getCampaignSummary,
    })));
    const [checkedCampaignId, setCheckedCampaignId] = useState<string | null>(null);
    const [summaryFailed, setSummaryFailed] = useState(false);

    useEffect(() => {
        if (!campaignId) {
            setCheckedCampaignId(null);
            setSummaryFailed(false);
            return;
        }

        let isCurrent = true;
        setCheckedCampaignId(null);
        setSummaryFailed(false);
        void getCampaignSummary(campaignId)
            .then(() => {
                if (isCurrent) setCheckedCampaignId(campaignId);
            })
            .catch(() => {
                if (isCurrent) {
                    setCheckedCampaignId(campaignId);
                    setSummaryFailed(true);
                }
            });

        return () => {
            isCurrent = false;
        };
    }, [campaignId, getCampaignSummary]);

    const currentStep = WIZARD_STEPS.find((step) => pathname === `/organisation/campaign/new${step.path}`);
    const summaryMatchesCampaign = Boolean(
        campaignId && campaignReview && String(campaignReview.campaign.id) === campaignId,
    );
    const completion = summaryMatchesCampaign ? campaignReview?.campaign.completion : null;

    useEffect(() => {
        if (!currentStep) return;
        if (!campaignId) {
            if (currentStep.id > 0) router.replace("/organisation/campaign/new");
            return;
        }
        if (checkedCampaignId !== campaignId || summaryFailed) return;

        if (!isWizardStepReachable(currentStep.id, completion)) {
            const firstIncomplete = getFirstIncompleteWizardStepId(completion);
            const redirectStep = WIZARD_STEPS.find((step) => step.id === firstIncomplete) ?? WIZARD_STEPS[0];
            const query = searchParams.toString();
            router.replace(`/organisation/campaign/new${redirectStep.path}${query ? `?${query}` : ""}`);
        }
    }, [campaignId, checkedCampaignId, completion, currentStep, router, searchParams, summaryFailed]);

    // if (campaignId && checkedCampaignId !== campaignId) {
    //     return <div className="py-8 text-center text-sm text-gray-500">Checking campaign progress...</div>;
    // }

    // if (campaignId && summaryFailed) {
    //     return <div role="alert" className="py-8 text-center text-sm text-red-600">Unable to verify campaign progress. Refresh the page and try again.</div>;
    // }

    // if (currentStep && !campaignId && currentStep.id > 0) {
    //     return <div className="py-8 text-center text-sm text-gray-500">Taking you to the first campaign step...</div>;
    // }

    // if (currentStep && campaignId && !isWizardStepReachable(currentStep.id, completion)) {
    //     return <div className="py-8 text-center text-sm text-gray-500">Taking you to the next available step...</div>;
    // }

    return (
        <div className="">
            <CampaignHeader title="Create a new campaign" description="Follow the steps below to create your campaign." />
            <WizardStepper />
            <div className="mt-6">
                {children}
            </div>
        </div>
    );
}