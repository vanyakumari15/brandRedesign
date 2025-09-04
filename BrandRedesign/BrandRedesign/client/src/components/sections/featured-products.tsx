import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "@/components/ui/product-card";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import type { Product } from "@shared/schema";

export default function FeaturedProducts() {
  const scrollRef = useScrollAnimation();
  const scrollRef2 = useScrollAnimation();
  const scrollRef3 = useScrollAnimation();

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const featuredProducts = products?.slice(0, 3) || [];

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={scrollRef} className="text-center mb-16 scroll-fade">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Signature</span> Collection
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Handcrafted blends that define our commitment to extraordinary coffee experiences
          </p>
        </div>

        <div ref={scrollRef2} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 scroll-fade">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="space-y-4">
                <Skeleton className="h-64 w-full rounded-2xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))
          ) : featuredProducts.length > 0 ? (
            featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product}
                onAddToCart={(productId) => {
                  console.log(`Adding product ${productId} to cart`);
                }}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground text-lg">No featured products available at the moment.</p>
            </div>
          )}
        </div>

        <div ref={scrollRef3} className="text-center mt-12 scroll-fade">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-primary/90 hover-lift"
            data-testid="button-view-all-products"
          >
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
