"use client";

import { useState } from "react";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { FilterTable } from "./filterTable";
import { TransactionFilters } from "./TransactionFilters";

const transactions = [
    { id: "TXN-2026-1048", date: "Dec 08, 2026", campaign: "Winter Launch", reference: "PAY-8F2A91", method: "Visa •••• 4242", amount: 1250, status: "Paid" },
    { id: "TXN-2026-1047", date: "Dec 05, 2026", campaign: "Holiday Retargeting", reference: "PAY-71C3D0", method: "Mastercard •••• 8210", amount: 780, status: "Paid" },
    { id: "TXN-2026-1046", date: "Dec 02, 2026", campaign: "Winter Launch", reference: "PAY-2A6E44", method: "Bank transfer", amount: 2000, status: "Pending" },
    { id: "TXN-2026-1045", date: "Nov 28, 2026", campaign: "Brand Awareness Q4", reference: "PAY-9B140C", method: "Visa •••• 4242", amount: 950, status: "Paid" },
    { id: "TXN-2026-1044", date: "Nov 22, 2026", campaign: "Holiday Retargeting", reference: "PAY-4C8D2F", method: "PayPal", amount: 640, status: "Failed" },
    { id: "TXN-2026-1043", date: "Nov 18, 2026", campaign: "Brand Awareness Q4", reference: "PAY-0E51B8", method: "Visa •••• 4242", amount: 1500, status: "Paid" },
    { id: "TXN-2026-1042", date: "Nov 12, 2026", campaign: "App Install Drive", reference: "PAY-6D30AA", method: "Bank transfer", amount: 1100, status: "Paid" },
    { id: "TXN-2026-1041", date: "Nov 07, 2026", campaign: "App Install Drive", reference: "PAY-3A92E7", method: "Mastercard •••• 8210", amount: 525, status: "Refunded" },
    { id: "TXN-2026-1040", date: "Oct 30, 2026", campaign: "Autumn Promotion", reference: "PAY-5F1B63", method: "Visa •••• 4242", amount: 875, status: "Paid" },
    { id: "TXN-2026-1039", date: "Oct 24, 2026", campaign: "Autumn Promotion", reference: "PAY-BC2471", method: "PayPal", amount: 430, status: "Paid" },
];

const PAGE_SIZE = 5;

function statusClass(status: string) {
    if (status === "Paid") return "bg-emerald-50 text-emerald-700";
    if (status === "Pending") return "bg-amber-50 text-amber-700";
    if (status === "Refunded") return "bg-slate-100 text-slate-700";
    return "bg-rose-50 text-rose-700";
}

export function TransactionsTable() {
    const [page, setPage] = useState(1);
    const pageCount = Math.ceil(transactions.length / PAGE_SIZE);
    const pageTransactions = transactions.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const [open, setOpen] = useState(false);
    const campaigns = [...new Set(transactions.map((transaction) => transaction.campaign))];
    const paymentMethods = [...new Set(transactions.map((transaction) => transaction.method))];

    return (
        <section className="rounded-xl border bg-white shadow-sm">
            <div className="flex flex-col gap-1 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-lg font-semibold">Recent payment transactions</h2>
                    <p className="text-sm text-muted-foreground">Payments made to fund your advertising campaigns.</p>
                </div>
                <FilterTable onClick={() => setOpen(!open)} />
            </div>
            <div className="px-2 sm:px-4">
                <Table>
                    <TableCaption className="pb-2">A record of your recent ad payments.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Transaction</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Campaign</TableHead>
                            <TableHead>Payment method</TableHead>
                            <TableHead>Reference</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pageTransactions.map((transaction) => (
                            <TableRow key={transaction.id}>
                                <TableCell className="font-medium">{transaction.id}</TableCell>
                                <TableCell>{transaction.date}</TableCell>
                                <TableCell>{transaction.campaign}</TableCell>
                                <TableCell>{transaction.method}</TableCell>
                                <TableCell className="font-mono text-xs">{transaction.reference}</TableCell>
                                <TableCell>
                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusClass(transaction.status)}`}>
                                        {transaction.status}
                                    </span>
                                </TableCell>
                                <TableCell className="text-right font-medium">${transaction.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <div className="flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">
                    Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, transactions.length)} of {transactions.length} transactions
                </p>
                <Pagination className="mx-0 w-auto justify-end">
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious
                                href="#transactions"
                                aria-disabled={page === 1}
                                className={page === 1 ? "pointer-events-none opacity-50" : ""}
                                onClick={(event) => {
                                    event.preventDefault();
                                    setPage((current) => Math.max(1, current - 1));
                                }}
                            />
                        </PaginationItem>
                        {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                            <PaginationItem key={pageNumber}>
                                <PaginationLink
                                    href="#transactions"
                                    isActive={page === pageNumber}
                                    aria-label={`Go to page ${pageNumber}`}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setPage(pageNumber);
                                    }}
                                >
                                    {pageNumber}
                                </PaginationLink>
                            </PaginationItem>
                        ))}
                        <PaginationItem>
                            <PaginationNext
                                href="#transactions"
                                aria-disabled={page === pageCount}
                                className={page === pageCount ? "pointer-events-none opacity-50" : ""}
                                onClick={(event) => {
                                    event.preventDefault();
                                    setPage((current) => Math.min(pageCount, current + 1));
                                }}
                            />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
            <TransactionFilters
                open={open}
                onClose={() => setOpen(false)}
                onApply={() => setOpen(false)}
                campaigns={campaigns}
                paymentMethods={paymentMethods}
            />
        </section>
    );
}
