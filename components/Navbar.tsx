"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { PieChart } from "lucide-react";

const links = [
    { href: "/savings", label: "Savings" },
    { href: "/bonds", label: "Bonds" },
    { href: "/index-funds", label: "Index Funds" },
    { href: "/crypto", label: "Crypto" },
];

export function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-20 items-center px-4 justify-between">
                <Link href="/" className="mr-8 flex items-center space-x-2">
                    <div className="rounded-full bg-primary/10 p-1.5 ring-1 ring-primary/20">
                        <PieChart className="h-5 w-5 text-primary" />
                    </div>
                    <span className="hidden font-serif text-xl font-bold tracking-tight text-foreground sm:inline-block">
                        Wealth<span className="text-primary italic">Guard</span>.
                    </span>
                </Link>
                <div className="flex items-center gap-6 md:gap-10">
                    <div className="hidden md:flex gap-8 text-sm font-medium">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "transition-all duration-300 hover:text-primary tracking-wide",
                                    pathname === link.href
                                        ? "text-primary font-semibold border-b-2 border-primary/50 pb-1"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    );
}
