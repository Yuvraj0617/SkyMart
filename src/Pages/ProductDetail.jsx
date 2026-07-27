import { useContext, useMemo } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import ProductBreadcrumb from "../Components/ProductBreadcrumb";
import ProductImageSection from "../Components/ProductImageSection";
import ProductInfoSection from "../Components/ProductInfoSection";
import RelatedProductsSection from "../Components/RelatedProductsSection";
import LoadingState from "../Components/LoadingState";
import ErrorState from "../Components/ErrorState";
import { CartContext } from "../Context/Cart";
import { ProductContext } from "../Context/Product";

// Category mapping for display
const categoryLabels = {
  smartphones: "Electronics",
  laptops: "Electronics",
  tablets: "Electronics",
  "mobile-accessories": "Electronics",
  "mens-shirts": "Clothing",
  "mens-shoes": "Clothing",
  tops: "Clothing",
  "womens-dresses": "Clothing",
  "womens-shoes": "Clothing",
  furniture: "Furniture",
  "home-decoration": "Furniture",
  "kitchen-accessories": "Home",
  groceries: "Home",
  "skin-care": "Home",
  fragrances: "Home",
  beauty: "Home",
};

// Helper function to format category
function formatCategory(category = "") {
  if (categoryLabels[category]) {
    return categoryLabels[category];
  }
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function ProductDetail() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { products, loading, error } = useContext(ProductContext);
  const { addToCart, cartItems } = useContext(CartContext);

  // Find product and related products
  const productIndex = products.findIndex(
    (item) => item.id === Number(productId)
  );
  const product = products[productIndex];
  const isInCart = cartItems.some((item) => item.id === product?.id);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (item) => item.category === product.category && item.id !== product.id
      )
      .slice(0, 5);
  }, [product, products]);

  // Handlers
  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart`);
  };

  const goToProductAt = (index) => {
    const nextProduct = products[index];
    if (nextProduct) {
      navigate(`/products/${nextProduct.id}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Error and Loading states
  if (loading) {
    return <LoadingState />;
  }

  if (error || !product) {
    return <ErrorState onBack={() => navigate("/shop")} />;
  }

  // Prepare data
  const category = formatCategory(product.category);
  const reviews = product.reviews?.length || Math.round(product.rating * 25);
  const productImage = product.images?.[0] || product.thumbnail;

  // Main render
  return (
    <main className="px-4 pb-16 pt-8 text-white sm:px-6 lg:px-[5vw]">
      {/* Breadcrumb Navigation */}
      <ProductBreadcrumb
        category={category}
        title={product.title}
        onBack={() => navigate("/shop")}
      />

      {/* Product Hero Section */}
      <section className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <ProductImageSection image={productImage} title={product.title} />

        <ProductInfoSection
          product={product}
          category={category}
          reviews={reviews}
          isInCart={isInCart}
          onAddToCart={handleAddToCart}
          onPrev={() => goToProductAt(productIndex - 1)}
          onNext={() => goToProductAt(productIndex + 1)}
          productIndex={productIndex}
          totalProducts={products.length}
        />
      </section>

      {/* Related Products Section */}
      <RelatedProductsSection relatedProducts={relatedProducts} />
    </main>
  );
}
