"use client";

import type { ReactNode } from "react";
import Button from "@/components/common/button";
import {
    Drawer,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerDescription,
} from "@/components/ui/drawer";
import { Separator } from "@/components/ui/separator"


interface DashboardDrawerProps {
    open: boolean;
    onClose: () => void;
    onApply: () => void;
    children: ReactNode;
    label?: string;
    title?: string;
    description?: string;
}

export function DashboardDrawer({
    open,
    onClose,
    onApply,
    children,
    label = "Apply",
    title = "Apply filters for matching results",
    description = "Selecting filters will help you narrow down the results and find the most relevant data for your analysis.",
}: DashboardDrawerProps) {
    const handleApply = () => {
        onApply();
        onClose();
    };

    return (
        <Drawer
            open={open}
            onOpenChange={(isOpen) => {
                if (!isOpen) onClose();
            }}
            swipeDirection="right"
        >
            <DrawerContent className="w-[min(24rem,100vw)]">
                <DrawerHeader>
                    <DrawerTitle className="text-lg font-semibold">{title}</DrawerTitle>
                    <DrawerDescription>{description}</DrawerDescription>
                </DrawerHeader>
                <Separator className="my-4" />
                <div className="flex-1 overflow-y-auto p-4">{children}</div>
                <DrawerFooter className="border-t pt-4">
                    <Button variant="ghost" onClick={onClose} className="bg-transparent text-black">
                        Cancel
                    </Button>
                    <Button type="button" onClick={handleApply}>
                        {label}
                    </Button>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}
