import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-void py-24 px-6 mt-auto border-t border-chalk/20">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 font-sans text-sm">
                <div className="md:col-span-2 space-y-6">
                    <h2 className="font-heading text-4xl tracking-wide text-chalk">
                        TRENCH KIDD
                    </h2>
                    <p className="text-concrete text-sm max-w-sm leading-relaxed">
                        Redefining the boundaries of modern streetwear. No re-stocks. All sales final.
                    </p>
                </div>

                <div className="space-y-6">
                    <h3 className="text-chalk text-xs font-semibold uppercase tracking-[0.2em]">
                        Newsletter
                    </h3>
                    <div className="flex w-full">
                        <Link
                            href="/gateway"
                            className="bg-chalk text-void text-xs font-bold uppercase tracking-wider px-8 py-4 hover:bg-concrete transition-colors w-full text-center"
                        >
                            Request Clearance
                        </Link>
                    </div>
                    <p className="text-concrete/60 text-[10px] uppercase tracking-wider">
                        Initiate sequence for exclusive drops and early access.
                    </p>
                </div>

                <div className="space-y-6 lg:pl-12">
                    <h3 className="text-chalk text-xs font-semibold uppercase tracking-[0.2em]">
                        Directory
                    </h3>
                    <ul className="text-concrete text-sm space-y-3 flex flex-col">
                        <Link href="/terms" className="hover:text-chalk w-fit transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="/policy" className="hover:text-chalk w-fit transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/support" className="hover:text-chalk w-fit transition-colors">
                            Support & Logistics
                        </Link>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto mt-24 pt-8 border-t border-chalk/20 flex flex-col md:flex-row justify-between items-center text-concrete/50 text-[10px] font-sans uppercase tracking-[0.2em]">
                <p>© {new Date().getFullYear()} TRENCH KIDD. ALL RIGHTS RESERVED.</p>
                <p className="mt-4 md:mt-0">PROTOTYPE VERSION</p>
            </div>
        </footer>
    );
}
