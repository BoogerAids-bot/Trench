"use client";

import Image from "next/image";

export default function Hero() {
    const scrollToShop = () => {
        const shopSection = document.getElementById("featured-items");
        if (shopSection) {
            shopSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative h-[80vh] w-full flex flex-col items-center justify-center overflow-hidden bg-void">
            {/* Simple Background */}
            <div className="absolute inset-0 w-full h-full z-0 opacity-30">
                <Image
                    src="/images/cinematicBackground.png"
                    alt="Trench Kidd Campaign"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
            </div>

            {/* Content Layer */}
            <div className="z-30 w-full max-w-[1400px] px-6 h-full flex flex-col justify-center">
                <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-12">
                    <div className="flex flex-col">
                        <h1 className="font-heading text-6xl md:text-[8rem] lg:text-[10rem] text-chalk uppercase leading-[0.85] tracking-tight m-0">
                            Drop <br />
                            <span className="text-chalk/40">Zero</span>
                        </h1>
                    </div>

                    <div className="flex flex-col items-start md:items-end max-w-sm w-full">
                        <p className="text-concrete font-sans text-sm md:text-base leading-relaxed mb-8 md:text-right">
                            The inaugural collection. Engineered garments for the modern landscape. Precision crafted, strictly limited.
                        </p>

                        <button
                            onClick={scrollToShop}
                            className="bg-transparent text-chalk font-sans text-xs font-medium px-8 py-4 tracking-[0.2em] uppercase border border-chalk/20 hover:border-chalk hover:bg-chalk hover:text-void w-full md:w-auto transition-colors"
                        >
                            Discover Collection
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
