"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { isWizardStepReachable, WIZARD_STEPS } from "@/lib/schemas/campaign-schema";
import { useStore } from "@/store/store";

export function WizardStepper() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const campaignId = searchParams.get("campaignId");
    const campaignReview = useStore((state) => state.campaignReview);
    const completion = campaignReview && String(campaignReview.campaign.id) === campaignId
        ? campaignReview.campaign.completion
        : null;

    return (
        <ol className="flex items-center gap-2">
            {WIZARD_STEPS.map((step) => {
                const stepPath = `/organisation/campaign/new${step.path}`;
                const href = campaignId
                    ? `${stepPath}?campaignId=${encodeURIComponent(campaignId)}`
                    : stepPath;
                const isActive = pathname === stepPath;
                const isReachable = isWizardStepReachable(step.id, completion);

                return (
                    <li key={step.key} className="flex items-center gap-2 flex-1">
                        {isReachable ? <Link
                            href={href}
                            aria-current={isActive ? "step" : undefined}
                            className={`flex items-center gap-2 text-foreground/80 text-sm sm:text-md font-normal font-semibold w-full py-2 border-b-2 ${isActive ? "border-primary" : "border-ink-100"}`}
                        >
                            <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs ${isActive
                                    ? "bg-signal-600 text-white"
                                    : "bg-ink-100 text-ink-500"
                                    }`}
                            >
                            </span>
                            {step.label}
                        </Link> : <span
                            aria-disabled="true"
                            className="flex w-full cursor-not-allowed items-center gap-2 border-b-2 border-ink-100 py-2 text-sm font-semibold text-ink-300"
                        >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink-100 text-xs" />
                            {step.label}
                        </span>}

                    </li>
                );
            })}
        </ol>
    );
}
