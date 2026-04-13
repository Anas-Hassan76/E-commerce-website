import { ProductList } from "@/components/product-list";
import { stripe } from "@/lib/stripe";


export default async function ProductPage() {
  const products = await stripe.products.list({
    limit: 100, // This will now fetch up to 100 products
    expand: ["data.default_price"],
    active: true, // Good practice to only show active products
  });

  return(
    <main className=" grow container mx-auto px-4 py-8" >
    <div className="pb-8">
      <h1 className="text-3xl font-bold leading-none tracking-tight text-foreground text-center mb-8">
        All Products
      </h1>
      <ProductList products={products.data} />
    </div>
    </main>
  )
}