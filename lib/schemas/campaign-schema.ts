import { z } from "zod";
import { BannerFormData, bannerFormSchema } from "./banner";

const dateInputSchema = z
    .union([z.string().min(1, "Select a start date"), z.date()])
    .transform((value) => new Date(value));

const optionalDateSchema = z
    .union([z.string(), z.date()])
    .optional()
    .transform((value) => (value ? new Date(value) : undefined));

export const campaignObjectiveSchema = z.enum(
    ["traffic", "awareness", "conversions", "app_installation"],
    { required_error: "Choose a campaign objective" },
);

const campaignBaseSchema = z.object({
    campaignName: z
        .string()
        .min(3, "Campaign name must be at least 3 characters")
        .max(80, "Campaign name must be under 80 characters"),
    description: z
        .string()
        .trim()
        .min(5, "Description must be at least 10 characters")
        .max(500, "Description must be 500 characters or fewer"),
    objective: campaignObjectiveSchema,
    startDate: dateInputSchema,
    endDate: optionalDateSchema,
});

export const campaignSchema = campaignBaseSchema
    .refine((data) => !data.endDate || data.endDate > data.startDate, {
        message: "End date must be after start date",
        path: ["endDate"],
    });

export const targetingSchema = z.object({
    geo: z
        .array(
            z.object({
                code: z.string().min(2, "Invalid ISO code"),
                label: z.string().min(1, "Location name required"),
            })
        )
        .min(1, "Select at least one location"),
    devices: z
        .array(z.enum(["desktop", "mobile", "tablet", "ctv",]))
        .min(1, "Select at least one device type"),
    // audienceSegments: z.array(z.string()).default([]),
    // placements: z.array(z.string()).min(1, "Select at least one placement/zone"),
});

export const budgetSchema = z
    .object({
        budgetType: z.enum(["daily", "lifetime"]),
        budgetAmount: z
            .number({ invalid_type_error: "Enter a budget amount" })
            .positive("Budget must be greater than 0")
            .min(50, "Minimum budget is $50"),
        pacing: z.enum(["standard", "accelerated"]),
    });

export const creativeAssetSchema = z.object({
    fileUrl: z.string().url("Upload didn't return a valid file URL"),
    type: z.enum(["image", "video", "html5"]),
    width: z.number().positive(),
    height: z.number().positive(),
});

export const creativeSchema = z.object({
    assets: z.array(creativeAssetSchema).min(1, "Upload at least one creative"),
    clickThroughUrl: z.string().url("Enter a valid destination URL"),
});

/** Full merged schema — used for final submit and for the Review step. */
export const fullCampaignSchema = campaignBaseSchema
    .merge(targetingSchema)
    .merge(bannerFormSchema)
    .merge(budgetSchema) // .refine() wraps the object; unwrap to merge, re-apply refine below
    .merge(creativeSchema)
    .refine((data) => !data.endDate || data.endDate > data.startDate, {
        message: "End date must be after start date",
        path: ["endDate"],
    });

export type CampaignData = z.infer<typeof campaignSchema>;
export type ObjectiveData = CampaignData;
export type TargetingData = z.infer<typeof targetingSchema>;
export type BudgetData = z.infer<typeof budgetSchema>;
export type CreativeData = z.infer<typeof creativeSchema>;
export type FullCampaignData = z.infer<typeof fullCampaignSchema>;

/**
 * A draft is always a *partial* campaign — early steps legitimately have
 * missing later-step data, and autosave must be able to persist incomplete
 * or even invalid data without blocking on validation.
 */
export type CampaignDraft = Partial<FullCampaignData> & {
    draftId: string;
    accountId: string;
    currentStep: number;
    completedSteps: number[];
    lastSavedAt: string | null;
    version: number; // optimistic-concurrency token
};



export const WIZARD_STEPS = [
    { id: 0, key: "campaign", label: "Campaign", path: "", completionKey: "basics" },
    { id: 1, key: "banner", label: "Banner", path: "/banner", completionKey: "creative" },
    { id: 2, key: "budget", label: "Budget & Schedule", path: "/budget", completionKey: "budget" },
    { id: 3, key: "review", label: "Review & Launch", path: "/review", completionKey: null },
] as const;

export type StepKey = (typeof WIZARD_STEPS)[number]["key"];

export type CampaignCompletionState = {
    basics: boolean;
    creative: boolean;
    budget: boolean;
    targeting: boolean;
};

export function isWizardStepReachable(
    stepId: number,
    completion: CampaignCompletionState | null | undefined,
): boolean {
    const stepIndex = WIZARD_STEPS.findIndex((step) => step.id === stepId);
    if (stepIndex < 0) return false;
    if (stepIndex === 0) return true;
    if (!completion) return false;

    return WIZARD_STEPS.slice(0, stepIndex).every((previousStep) =>
        previousStep.completionKey !== null && completion[previousStep.completionKey],
    );
}

export function getFirstIncompleteWizardStepId(
    completion: CampaignCompletionState | null | undefined,
): number {
    if (!completion) return WIZARD_STEPS[0].id;

    return WIZARD_STEPS.find(
        (step) => step.completionKey !== null && !completion[step.completionKey],
    )?.id ?? WIZARD_STEPS[WIZARD_STEPS.length - 1].id;
}

/** Cross-field rules that can't be checked until later steps exist. Run at Review. */
export interface CrossFieldRule {
    id: string;
    check: (data: Partial<FullCampaignData>) => boolean;
    message: string;
    severity: "warning" | "error";
}

export const crossFieldRules: CrossFieldRule[] = [
    // {
    //     id: "budget-vs-placements",
    //     check: (data) => {
    //         if (!data.budgetAmount || !data.placements) return true;
    //         const estimatedMinBudget = data.placements.length * 5;
    //         return data.budgetAmount >= estimatedMinBudget;
    //     },
    //     message:
    //         "Your budget may be too low for the selected placements to deliver meaningfully.",
    //     severity: "warning",
    // },
    {
        id: "creative-dimension-match",
        check: (data) => {
            if (!data.assets || data.assets.length === 0) return true;
            // Placeholder rule: real implementation would look up each placement's
            // required dimensions and compare against uploaded creative sizes.
            return data.assets.every((a) => a.width > 0 && a.height > 0);
        },
        message: "One or more creatives don't match the selected placement dimensions.",
        severity: "error",
    },
];

export function getStepSchema(stepKey: StepKey) {
    switch (stepKey) {
        case "campaign":
            return campaignSchema;
        case "banner":
            return targetingSchema;
        case "budget":
            return budgetSchema;
        case "review":
            return fullCampaignSchema;
    }
}
