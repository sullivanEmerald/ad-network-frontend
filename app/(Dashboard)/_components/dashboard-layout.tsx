"use client"
import { Button } from '@/components/ui/button'
import * as Collapsible from '@radix-ui/react-collapsible'
import { ChevronDown, ChevronLeft, LucideIcon, Menu } from 'lucide-react'
import { ReactNode, useState } from "react"
import {
    LayoutDashboard,
    PlusCircle,
    Megaphone,
    CreditCard,
    Receipt,
} from "lucide-react";
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { AppLogo } from '@/components/common/logo'

type RouteGroupType = {
    group: string,
    items: {
        href: string,
        label: string,
        icon: LucideIcon,
    }[]
}
``
export const DASHBOARD_GROUPS: RouteGroupType[] = [

    {
        group: "Dashboard",
        items: [
            {
                href: "/organisation/dashboard",
                label: "Home",
                icon: LayoutDashboard
            }
        ]
    },

    {
        group: "Campaigns",
        items: [
            {
                href: "/organisation/campaigns/new",
                label: "Create",
                icon: PlusCircle
            },
            {
                href: "/organisation/campaigns",
                label: "Campaigns",
                icon: Megaphone
            }
        ]
    },
    {
        group: "Payment",
        items: [
            {
                href: "/organisation/payment",
                label: "Make payment",
                icon: CreditCard
            },
            {
                href: "/organisation/payment",
                label: "Invoices",
                icon: Receipt
            }
        ]
    }
]


type DashboardLayoutProps = { children: ReactNode }

const RouteGroup = ({ group, items }: RouteGroupType) => {
    const [open, setOpen] = useState(false)
    const pathname = usePathname();

    return (
        <Collapsible.Root open={open} onOpenChange={setOpen}>
            <Collapsible.Trigger asChild>
                <Button className="text-foreground/80 text-md w-full font-normal flex justify-between" variant="ghost">
                    {group}
                    <div className={`transition-transform ${open ? "rotate-180" : ""}`}>
                        <ChevronDown />
                    </div>
                </Button>
            </Collapsible.Trigger>
            <Collapsible.Content forceMount>
                <motion.div
                    className={`flex flex-col gap-2 ${!open ? "pointer-events-none" : ""}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: open ? 1 : 0, height: open ? "auto" : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {items.map((item) => (
                        <Link
                            href={item.href}
                            key={item.href}
                            className={`flex items-center rounded-md px-5 py-1 transition-all ${pathname === item.href ? "hover:bg-foreground/5" : "hover:bg-foreground/10"}`}
                        >
                            <div className={`flex items-center gap-2 ${pathname === item.href ? "text-primary" : "text-foreground/80"}`}>
                                <item.icon className="size-4" />
                                <span className='text-sm'>{item.label}</span>
                            </div>
                        </Link>
                    ))}
                </motion.div>
            </Collapsible.Content>
        </Collapsible.Root>
    )
}



const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    const [open, setOpen] = useState(true)

    return (
        <div className='flex'>
            <div
                className={`fixed top-0 right-0 z-10 flex h-13 items-center border-b border-gray-200 px-4 shadow backdrop-blur-md transition-[left] duration-300 ${open ? "left-64" : "left-0"}`}
            >
                <div className='flex items-center justify-between w-full'>
                    <Collapsible.Root className='h-full' open={open} onOpenChange={setOpen} >
                        <Collapsible.Trigger className='' asChild>
                            <Button size="icon" variant="outline" className={` top-2 ${open ? "hidden" : ""}`}>
                                <Menu />
                            </Button>
                        </Collapsible.Trigger>
                    </Collapsible.Root>

                    <div className='self-end '>
                        <span className="text-lg font-bold text-gray-400 tracking-tight">Hi, Welcome Back</span>
                    </div>
                </div>
            </div>

            <Collapsible.Root className='fixed top-0 left-0 z-20 h-dvh' open={open} onOpenChange={setOpen} >
                <Collapsible.Content forceMount>
                    <div className={`fixed top-0 left-0 h-screen w-64 border p-4 transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
                        <div className='flex items-center justify-between'>
                            <AppLogo />
                            <Collapsible.Trigger asChild>
                                <Button size="icon" variant="outline">
                                    <ChevronLeft />
                                </Button>
                            </Collapsible.Trigger>
                        </div>
                        <div className='mt-10 flex flex-col gap-4'>
                            {DASHBOARD_GROUPS.map((routeGroup) => (
                                <RouteGroup {...routeGroup} key={routeGroup.group} />
                            ))}
                        </div>
                    </div>
                </Collapsible.Content>
            </Collapsible.Root>
            <main className={`transition-margin mt-10 flex-1 p-4 duration-300 ${open ? "ml-66" : "ml-0"}`}>
                {children}
            </main>
        </div>
    )
}


export { DashboardLayout }