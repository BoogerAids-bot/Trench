import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { MOCK_PRODUCTS } from "@/lib/mockData";

export default function Home() {
  // Grab the first 3 products for the featured section
  const featured = MOCK_PRODUCTS.slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      <Hero />

      {/* Featured Items Grid */}
      <section id="featured-items" className="container mx-auto px-4 py-24 min-h-[50vh]">
        <div className="flex flex-col items-center mb-24">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-chalk uppercase tracking-wide mb-6 text-center">
            New Arrivals
          </h2>
          <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-chalk to-transparent mb-4"></div>
          <p className="text-concrete font-sans text-xs uppercase tracking-[0.2em]">Curated Selection</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 mt-16">
          {featured.map(product => (
            <ProductCard key={product.sku} product={product as any} />
          ))}
        </div>
      </section>

      {/* Prototype Notice */}
      <div className="container mx-auto px-4 pb-24">
        <div className="bg-chalk/5 border border-chalk/20 p-8 text-center">
          <p className="text-concrete text-sm uppercase tracking-wider mb-2">⚠️ PROTOTYPE VERSION</p>
          <p className="text-concrete/70 text-xs">This is an unfinished prototype. Features may be incomplete or missing.</p>
        </div>
      </div>
    </div>
  );
}
