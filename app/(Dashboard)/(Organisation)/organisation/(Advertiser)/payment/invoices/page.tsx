import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const invoices = [
    { number: "INV-2026-108", campaign: "Winter Launch", period: "Dec 01–31, 2026", issued: "Dec 01, 2026", due: "Dec 15, 2026", status: "Paid", method: "Visa •••• 4242", amount: 1250 },
    { number: "INV-2026-107", campaign: "Holiday Retargeting", period: "Nov 15–30, 2026", issued: "Nov 15, 2026", due: "Nov 29, 2026", status: "Paid", method: "Mastercard •••• 8210", amount: 780 },
    { number: "INV-2026-106", campaign: "Brand Awareness Q4", period: "Nov 01–30, 2026", issued: "Nov 01, 2026", due: "Nov 15, 2026", status: "Paid", method: "Visa •••• 4242", amount: 950 },
    { number: "INV-2026-105", campaign: "App Install Drive", period: "Oct 15–31, 2026", issued: "Oct 15, 2026", due: "Oct 29, 2026", status: "Overdue", method: "Bank transfer", amount: 1100 },
    { number: "INV-2026-104", campaign: "Autumn Promotion", period: "Oct 01–15, 2026", issued: "Oct 01, 2026", due: "Oct 15, 2026", status: "Paid", method: "PayPal", amount: 875 },
    { number: "INV-2026-103", campaign: "Brand Awareness Q4", period: "Sep 15–30, 2026", issued: "Sep 15, 2026", due: "Sep 29, 2026", status: "Paid", method: "Visa •••• 4242", amount: 1500 },
    { number: "INV-2026-102", campaign: "App Install Drive", period: "Sep 01–15, 2026", issued: "Sep 01, 2026", due: "Sep 15, 2026", status: "Pending", method: "Bank transfer", amount: 525 },
    { number: "INV-2026-101", campaign: "Summer Reach", period: "Aug 15–31, 2026", issued: "Aug 15, 2026", due: "Aug 29, 2026", status: "Paid", method: "Mastercard •••• 8210", amount: 640 },
    { number: "INV-2026-100", campaign: "Summer Reach", period: "Aug 01–15, 2026", issued: "Aug 01, 2026", due: "Aug 15, 2026", status: "Paid", method: "Visa •••• 4242", amount: 430 },
    { number: "INV-2026-099", campaign: "Spring Awareness", period: "Jul 15–31, 2026", issued: "Jul 15, 2026", due: "Jul 29, 2026", status: "Paid", method: "PayPal", amount: 920 },
];

function statusClass(status: string) {
    if (status === "Paid") return "bg-emerald-50 text-emerald-700";
    if (status === "Pending") return "bg-amber-50 text-amber-700";
    return "bg-rose-50 text-rose-700";
}

export default function InvoicesPage() {
    const paidCount = invoices.filter((invoice) => invoice.status === "Paid").length;
    const outstanding = invoices
        .filter((invoice) => invoice.status !== "Paid")
        .reduce((total, invoice) => total + invoice.amount, 0);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">Invoices</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Review billing documents for your advertising campaigns.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <p className="text-sm text-muted-foreground">Total invoices</p>
                    <p className="mt-2 text-2xl font-semibold">{invoices.length}</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <p className="text-sm text-muted-foreground">Paid invoices</p>
                    <p className="mt-2 text-2xl font-semibold">{paidCount}</p>
                </div>
                <div className="rounded-xl border bg-white p-5 shadow-sm">
                    <p className="text-sm text-muted-foreground">Outstanding balance</p>
                    <p className="mt-2 text-2xl font-semibold">
                        ${outstanding.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </p>
                </div>
            </div>

            <section className="rounded-xl border bg-white shadow-sm">
                <div className="border-b px-5 py-4">
                    <h2 className="font-semibold">Invoice history</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Invoices for campaign spend, including billing periods and payment status.
                    </p>
                </div>
                <div className="px-2 sm:px-4">
                    <Table>
                        <TableCaption className="pb-2">A list of your recent advertising invoices.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[145px]">Invoice</TableHead>
                                <TableHead>Campaign</TableHead>
                                <TableHead>Billing period</TableHead>
                                <TableHead>Issued</TableHead>
                                <TableHead>Due date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Payment method</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {invoices.map((invoice) => (
                                <TableRow key={invoice.number}>
                                    <TableCell className="font-medium">{invoice.number}</TableCell>
                                    <TableCell>{invoice.campaign}</TableCell>
                                    <TableCell>{invoice.period}</TableCell>
                                    <TableCell>{invoice.issued}</TableCell>
                                    <TableCell>{invoice.due}</TableCell>
                                    <TableCell>
                                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusClass(invoice.status)}`}>
                                            {invoice.status}
                                        </span>
                                    </TableCell>
                                    <TableCell>{invoice.method}</TableCell>
                                    <TableCell className="text-right font-medium">
                                        ${invoice.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </section>
        </div>
    );
}
