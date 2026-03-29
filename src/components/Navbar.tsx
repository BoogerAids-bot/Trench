"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-charcoal/80 backdrop-blur-sm border-b border-chalk/10">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                {/* Left Links */}
                <div className="flex-1 flex items-center justify-start gap-8 font-sans text-[11px] uppercase tracking-[0.25em] font-medium text-concrete">
                    <Link href="/shop" className="hover:text-chalk transition-colors">
                        Collections
                    </Link>
                    <Link href="/archive" className="hover:text-chalk transition-colors hidden md:block">
                        Archive
                    </Link>
                </div>

                {/* Center Logo */}
                <Link href="/" className="font-heading text-3xl tracking-wide text-chalk hover:opacity-80 transition-opacity">
                    TRENCH KIDD
                </Link>

                {/* Right Actions */}
                <div className="flex-1 flex items-center justify-end gap-8 text-concrete font-sans text-[11px] uppercase tracking-[0.25em] font-medium">
                    <Link href="/account" className="hover:text-chalk transition-colors hidden md:block">
                        Account
                    </Link>
                    <button className="flex items-center gap-2 hover:text-chalk transition-colors">
                        <span>Cart</span>
                        <ShoppingCart className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </nav>
    );
}
