
import { getCardColor } from "@/data/constants";
interface StatCardProps {
    title: string;
    value: string | number | undefined;
    card: string;
}

export function StatCard({
    title,
    value,
    card
}: StatCardProps) {
    return (
        <div
            className="rounded-lg border border-gray-200 p-5 h-40 flex flex-col justify-center items-center text-center shadow-sm bg-white cursor-pointer transition-all hover:shadow-md"
            style={{ borderLeft: `3px solid ${getCardColor(card)}` }}>
            <p className="text-md text-muted-foreground">
                {title}
            </p>

            <p className="mt-1 text-2xl text-black font-semibold">
                {value !== null && value !== undefined ? value : 0}
            </p>
        </div>
    );
}