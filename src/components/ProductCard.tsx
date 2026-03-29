"use client";

import Image from "next/image";
import Link from "next/link";

export interface ProductProps {
    sku: string;
    title: string;
    price: number;
    category: string;
    image?: string;
    specs: Record<string, string>;
}

export default function ProductCard({ product }: { product: ProductProps }) {
    return (
        <Link href={`/shop/${product.sku}`} className="group block h-full">
            <div className="relative aspect-[3/4] bg-chalk/10 border border-chalk/20 mb-6 overflow-hidden">
                {/* Product Image */}
                {product.image ? (
                    <div className="absolute inset-0 w-full h-full">
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </div>
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-charcoal/30 text-concrete font-sans text-[10px] tracking-[0.2em] uppercase">
                        Asset Unavailable
                    </div>
                )}
            </div>

            {/* Product Meta */}
            <div className="flex flex-col gap-2 px-2">
                <div className="flex justify-between items-start gap-4">
                    <h3 className="font-sans text-sm md:text-base text-chalk tracking-wide leading-relaxed line-clamp-1 font-medium">
                        {product.title}
                    </h3>
                    <span className="font-sans text-sm md:text-base text-chalk shrink-0 tracking-wider">
                        ₹{product.price.toLocaleString("en-IN")}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <p className="font-sans text-[10px] text-concrete uppercase tracking-[0.2em]">
                        {product.category}
                    </p>
                    <div className="w-1 h-1 rounded-full bg-charcoal" />
                    <p className="font-sans text-[10px] text-concrete uppercase tracking-[0.2em]">
                        {product.sku}
                    </p>
                </div>
            </div>
        </Link>
    );
}
