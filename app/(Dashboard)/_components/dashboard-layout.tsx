"use client"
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
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { AppLogo } from '@/components/common/logo'
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
    BadgeCheckIcon,
    BellIcon,
    CreditCardIcon,
    LogOutIcon,
    SettingsIcon
} from "lucide-react";
import { useStore } from '@/store/store';
import { authenticationEndpoints } from '@/endpoints/auth';

type RouteGroupType = {
    group: string,
    items: {
        href: string,
        label: string,
        icon: LucideIcon,
    }[]
}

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
                href: "/organisation/campaign/new",
                label: "Create New Campaign",
                icon: PlusCircle
            },
            {
                href: "/organisation/campaign",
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
                href: "/organisation/payment/invoices",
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
                    {items.map((item, i) => (
                        <Link
                            href={item.href}
                            key={i + 1}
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
    const user = useStore((state) => state.user);
    const logout = useStore((state) => state.logout);
    const router = useRouter();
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

                    <div className='self-end'>
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                <div className='flex items-center gap-2  px-3 py-1 text-sm font-medium text-gray-700 cursor-pointer rounded-md hover:bg-gray-100'>
                                    <Avatar className="size-8">
                                        <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className='hidden md:inline'>{user?.name}</span>
                                </div>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className='w-56 cursor-pointer bg-gray-50 p-2 text-gray-700 shadow-lg'>
                                <div className='px-2 py-2'>
                                    <p className='text-sm font-normal'>My Account</p>
                                    <span className='text-xs text-gray-400'>{user?.email}</span>
                                </div>
                                {/* <DropdownMenuSeparator /> */}
                                <DropdownMenuGroup className='flex flex-col gap-2 bg-white'>
                                    <DropdownMenuItem className='cursor-pointer'>
                                        <BadgeCheckIcon />
                                        Account
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className='cursor-pointer'   >
                                        <CreditCardIcon />
                                        Billing
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className='cursor-pointer'>
                                        <SettingsIcon />
                                        Settings
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                                {/* <DropdownMenuSeparator /> */}
                                <DropdownMenuItem className='cursor-pointer mt-2' onClick={async () => {
                                    await logout();
                                    router.push(authenticationEndpoints.login);
                                }}>
                                    <LogOutIcon />
                                    Sign Out
                                </DropdownMenuItem>
                            </DropdownMenuContent>

                        </DropdownMenu>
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
                            {DASHBOARD_GROUPS.map((routeGroup, i) => (
                                <RouteGroup {...routeGroup} key={i + 1} />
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