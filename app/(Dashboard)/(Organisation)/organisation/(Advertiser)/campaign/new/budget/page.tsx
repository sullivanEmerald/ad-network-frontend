"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { budgetSchema, type BudgetData } from "@/lib/schemas/campaign-schema";
import { Field } from "@/components/ui/field";
import { StepFooter } from "@/components/wizard/StepFooter";
import { useStore } from "@/store/store";
import Input from "@/components/common/input";
import { useSearchParams } from "next/navigation";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { FullCampaignData } from "@/lib/schemas/campaign-schema";

export default function BudgetStep() {
    const campaignId = useSearchParams().get("campaignId");
    const updateBudget = useStore((state) => state.updateBudget);
    const draft = useStore((state) => state.campaignDraft);


    const {
        register,
        control,
        trigger,
        reset,
        setValue,
        watch,
        formState: { errors },
    } = useForm<BudgetData>({
        resolver: zodResolver(budgetSchema),
        defaultValues: {
            budgetType: "daily",
            budgetAmount: 50,
            pacing: "standard",
        },
        mode: "onBlur",
    });

    const values = watch();


    const handleUpdateBudget = async (data: Partial<FullCampaignData>) => {
        if (!campaignId) {
            throw new Error("Campaign is missing.");
        }

        try {
            const result = await updateBudget(campaignId, data);
            return result;
        } catch (error) {
            console.error("Error updating budget:", error);
            throw error;
        }
    };

    // useEffect(() => {
    //     if (draft) {
    //         reset({
    //             budgetType: draft.budgetType ?? "daily",
    //             budgetAmount: draft.budgetAmount,
    //             pacing: draft.pacing ?? "standard",
    //         });
    //     }
    // }, [draft, reset]);

    // useEffect(() => {
    //     if (formValues) {
    //         updateDraft(formValues);
    //     }
    // }, [formValues, updateDraft]);

    return (
        <form className="space-y-4">
            <Field label="Budget type" htmlFor="budgetType">
                <Select
                    value={values.budgetType ?? "daily"}
                    onValueChange={(value) => {
                        if (value == null) return;
                        setValue("budgetType", value, {
                            shouldValidate: true,
                            shouldDirty: true,
                        });
                    }}
                >
                    <SelectTrigger className="w-full rounded-sm border border-gray-600 !px-4 !py-6 text-sm placeholder:text-gray-400">
                        <SelectValue placeholder="Select a budget type" />
                    </SelectTrigger>
                    <SelectContent className="">
                        <SelectItem value="daily" className="">
                            Daily
                        </SelectItem>
                        <SelectItem value="lifetime" className="">
                            Lifetime
                        </SelectItem>
                    </SelectContent>
                </Select>
            </Field>

            <Field
                label={
                    values.budgetType === "lifetime"
                        ? "Total budget ($)"
                        : "Daily budget ($)"
                }
                htmlFor="budgetAmount"
                error={errors.budgetAmount?.message}
            >
                <Input
                    id="budgetAmount"
                    type="number"
                    step="1"
                    {...register("budgetAmount", { valueAsNumber: true })}
                    className="w-full rounded-sm border border-gray-600 !px-4 !py-4 text-sm"
                    placeholder="50"
                />
            </Field>

            <Field
                label="Pacing"
                htmlFor="pacing"
                hint="Standard spreads spend evenly; accelerated spends as fast as possible"
            >
                <Select
                    value={values.pacing ?? "standard"}
                    onValueChange={(value) => {
                        if (value == null) return;
                        setValue("pacing", value, {
                            shouldValidate: true,
                            shouldDirty: true,
                        });
                    }}
                >
                    <SelectTrigger className="w-full rounded-sm border border-gray-600 !px-4 !py-6 text-sm placeholder:text-black">
                        <SelectValue placeholder="Select a pacing option" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="standard">Standard</SelectItem>
                        <SelectItem value="accelerated">Accelerated</SelectItem>
                    </SelectContent>
                </Select>
            </Field>

            <StepFooter
                currentStepId={2}
                onCreate={handleUpdateBudget}
                data={values}
                onNext={() => {
                    void trigger();
                    return budgetSchema.safeParse(values).success;
                }}
            />
        </form>
    );
}