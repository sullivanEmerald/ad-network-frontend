import Input from "@/components/common/input";
import Button from "@/components/common/button";

const FilterTable = ({ onClick }: { onClick: () => void }) => {
    return (
        <div className="flex items-center gap-2">
            <Input
                placeholder="search by campaign name"
                className="border-none py-3 px-3 text-sm placeholder:text-muted-foreground focus:ring-0"
            />
            <Button onClick={onClick}>Apply</Button>
        </div>
    );
};


export { FilterTable };