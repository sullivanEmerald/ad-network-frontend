"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Eye, MousePointerClick, ShoppingBag, Smartphone } from "lucide-react";
import { campaignSchema, type CampaignData } from "@/lib/schemas/campaign-schema";
import { Field } from "@/components/ui/field";
import Input from "@/components/common/input";
import { Textarea } from "@/components/ui/textarea";
import { StepFooter } from "@/components/wizard/StepFooter";
import { useStore } from "@/store/store";
import { DatePicker } from "@/components/ui/date-picker";

const OBJECTIVES: {
    value: CampaignData["objective"];
    label: string;
    hint: string;
    Icon: typeof MousePointerClick;
}[] = [
        { value: "traffic", label: "Website traffic", hint: "Bring more people to your website or landing page.", Icon: MousePointerClick },
        { value: "awareness", label: "Brand awareness", hint: "Increase visibility and reach a broader audience.", Icon: Eye },
        { value: "conversions", label: "Conversions", hint: "Encourage valuable actions like purchases or sign-ups.", Icon: ShoppingBag },
        { value: "app_installation", label: "App installs", hint: "Drive downloads of your iOS or Android app.", Icon: Smartphone },
    ];

export default function Campaign() {
    const createCampaign = useStore((state) => state.createCampaign);
    const {
        register,
        watch,
        trigger,
        formState: { errors },
    } = useForm<z.input<typeof campaignSchema>, undefined, CampaignData>({
        resolver: zodResolver(campaignSchema),
        defaultValues: {
            campaignName: "",
            description: "",
            objective: undefined,
            startDate: undefined,
            endDate: undefined,
        },
        mode: "onBlur",
    });

    const values = watch();
    const campaignData = {
        ...values,
        startDate: values.startDate ? new Date(values.startDate) : undefined,
        endDate: values.endDate ? new Date(values.endDate) : undefined,
    };

    return (
        <div>
            <Field label="Campaign name" htmlFor="campaignName" error={errors.campaignName?.message}>
                <Input
                    id="campaignName"
                    type="text"
                    {...register("campaignName")}
                    // className="w-full rounded-sm border border-ink-100 px-3 py-2 text-sm"
                    placeholder="e.g. Spring Sale Promo"
                />
            </Field>

            <Field
                label="Campaign description"
                htmlFor="description"
                hint="Briefly explain what this campaign promotes and who it is for."
                error={errors.description?.message}
            >
                <Textarea
                    id="description"
                    rows={4}
                    maxLength={500}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby="description-count"
                    placeholder="Describe your campaign, its offer, and the audience you want to reach..."
                    {...register("description")}
                />
                <p id="description-count" className="mt-1 text-right text-xs text-gray-500" aria-live="polite">
                    {values.description?.length ?? 0}/500
                </p>
            </Field>

            <div className="grid grid-cols-2 gap-4">
                <Field
                    label="Start date"
                    htmlFor="startDate"
                    error={errors.startDate?.message}
                >
                    <DatePicker
                        id="startDate"
                        className="text-black"
                        {...register("startDate")}
                    />
                </Field>
                <Field
                    label="End date (optional)"
                    htmlFor="endDate"
                    error={errors.endDate?.message}
                >
                    <DatePicker
                        id="endDate"
                        className="text-black"
                        {...register("endDate")}
                    />
                </Field>
            </div>

            <fieldset className="mt-7" aria-describedby={errors.objective ? "objective-error" : "objective-help"}>
                <legend className="text-base font-semibold text-black">What is your campaign objective?</legend>
                <p id="objective-help" className="mt-1 text-sm text-gray-500">
                    Choose the outcome you want this campaign to focus on.
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Campaign objective">
                    {OBJECTIVES.map(({ value, label, hint, Icon }) => {
                        const selected = values.objective === value;

                        return (
                            <label key={value} className="cursor-pointer">
                                <input
                                    type="radio"
                                    value={value}
                                    className="peer sr-only"
                                    aria-invalid={Boolean(errors.objective)}
                                    {...register("objective")}
                                />
                                <span className={`flex min-h-28 items-start gap-3 rounded-xl border p-4 transition peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-primary ${selected
                                    ? "border-primary bg-primary/10"
                                    : "border-ink-100 bg-white hover:border-ink-300"
                                    }`}>
                                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${selected ? "bg-primary/20 text-primary" : "bg-ink-100 text-gray-500"}`}>
                                        <Icon className="size-5" aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="flex items-center justify-between gap-2 font-semibold text-black">
                                            {label}
                                            <span className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${selected ? "border-primary bg-primary text-ink-950" : "border-ink-300 text-transparent"}`}>
                                                {selected && <Check className="size-3.5" aria-hidden="true" />}
                                            </span>
                                        </span>
                                        <span className="mt-1 block text-sm leading-5 text-gray-500">{hint}</span>
                                    </span>
                                </span>
                            </label>
                        );
                    })}
                </div>
                {errors.objective && (
                    <p id="objective-error" className="mt-2 text-sm text-danger" role="alert">
                        {errors.objective.message}
                    </p>
                )}
            </fieldset>

            <StepFooter
                currentStepId={0}
                data={campaignData}
                onCreate={createCampaign}
                onNext={() => {
                    trigger();
                    const result = campaignSchema.safeParse(values);
                    return result.success;
                }}
            />
        </div>
    );
}
