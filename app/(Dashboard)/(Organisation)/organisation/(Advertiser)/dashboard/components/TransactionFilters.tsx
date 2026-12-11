"use client";

import { useState } from "react";
import Input from "@/components/common/input";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { DashboardDrawer } from "./DashboardDrawer";

export interface TransactionFilterValues {
    transactionId: string;
    reference: string;
    dateFrom: string;
    dateTo: string;
    campaign: string;
    paymentMethod: string;
    status: string;
    amountFrom: string;
    amountTo: string;
}

interface TransactionFiltersProps {
    open: boolean;
    onClose: () => void;
    onApply: (filters: TransactionFilterValues) => void;
    campaigns: string[];
    paymentMethods: string[];
}

const initialFilters: TransactionFilterValues = {
    transactionId: "",
    reference: "",
    dateFrom: "",
    dateTo: "",
    campaign: "",
    paymentMethod: "",
    status: "",
    amountFrom: "",
    amountTo: "",
};

export function TransactionFilters({
    open,
    onClose,
    onApply,
    campaigns,
    paymentMethods,
}: TransactionFiltersProps) {
    const [filters, setFilters] = useState<TransactionFilterValues>(initialFilters);

    const updateFilter = (field: keyof TransactionFilterValues, value: string) => {
        setFilters((current) => ({ ...current, [field]: value }));
    };

    return (
        <DashboardDrawer
            open={open}
            onClose={onClose}
            onApply={() => onApply(filters)}
            title=" Filter Transactions"
            description="Refine your transaction search by applying the following filters:"
        >
            <div>
                <Field label="Transaction ID" htmlFor="transaction-id">
                    <Input
                        id="transaction-id"
                        value={filters.transactionId}
                        onChange={(event) => updateFilter("transactionId", event.target.value)}
                        placeholder="e.g. TXN-2026-1048"
                        className="rounded-lg border border-input bg-transparent py-3 pl-3 text-sm"
                    />
                </Field>

                <Field label="Reference" htmlFor="transaction-reference">
                    <Input
                        id="transaction-reference"
                        value={filters.reference}
                        onChange={(event) => updateFilter("reference", event.target.value)}
                        placeholder="e.g. PAY-8F2A91"
                        className="rounded-lg border border-input bg-transparent py-3 pl-3 text-sm"
                    />
                </Field>

                <div className="grid grid-cols-2 gap-3">
                    <Field label="From date" htmlFor="date-from">
                        <DatePicker
                            id="date-from"
                            value={filters.dateFrom}
                            onChange={(event) => updateFilter("dateFrom", event.target.value)}
                        />
                    </Field>
                    <Field label="To date" htmlFor="date-to">
                        <DatePicker
                            id="date-to"
                            value={filters.dateTo}
                            onChange={(event) => updateFilter("dateTo", event.target.value)}
                        />
                    </Field>
                </div>

                <Field label="Campaign" htmlFor="campaign-filter">
                    <Select value={filters.campaign || null} onValueChange={(value) => updateFilter("campaign", value ?? "")}>
                        <SelectTrigger id="campaign-filter" className="w-full">
                            <SelectValue placeholder="Select a campaign" />
                        </SelectTrigger>
                        <SelectContent>
                            {campaigns.map((campaign) => (
                                <SelectItem key={campaign} value={campaign}>{campaign}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>

                <Field label="Payment method" htmlFor="payment-method-filter">
                    <Select value={filters.paymentMethod || null} onValueChange={(value) => updateFilter("paymentMethod", value ?? "")}>
                        <SelectTrigger id="payment-method-filter" className="w-full">
                            <SelectValue placeholder="Select a payment method" />
                        </SelectTrigger>
                        <SelectContent>
                            {paymentMethods.map((method) => (
                                <SelectItem key={method} value={method}>{method}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>

                <Field label="Status" htmlFor="status-filter">
                    <Select value={filters.status || null} onValueChange={(value) => updateFilter("status", value ?? "")}>
                        <SelectTrigger id="status-filter" className="w-full">
                            <SelectValue placeholder="Select a status" />
                        </SelectTrigger>
                        <SelectContent>
                            {["Paid", "Pending", "Failed", "Refunded"].map((status) => (
                                <SelectItem key={status} value={status}>{status}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </Field>

                <div className="grid grid-cols-2 gap-3">
                    <Field label="Minimum amount" htmlFor="amount-from">
                        <Input
                            id="amount-from"
                            type="number"
                            value={filters.amountFrom}
                            onChange={(event) => updateFilter("amountFrom", event.target.value)}
                            placeholder="0.00"
                            className="rounded-lg border border-input bg-transparent py-3 pl-3 text-sm"
                        />
                    </Field>
                    <Field label="Maximum amount" htmlFor="amount-to">
                        <Input
                            id="amount-to"
                            type="number"
                            value={filters.amountTo}
                            onChange={(event) => updateFilter("amountTo", event.target.value)}
                            placeholder="0.00"
                            className="rounded-lg border border-input bg-transparent py-3 pl-3 text-sm"
                        />
                    </Field>
                </div>
            </div>
        </DashboardDrawer>
    );
}
