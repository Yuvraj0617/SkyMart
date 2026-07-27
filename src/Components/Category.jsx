import { useContext, useMemo } from "react";
import { ProductContext } from "../Context/Product";
import { Laptop, Shirt, Sofa, House, Dumbbell, Gem } from "lucide-react";

const categoryMap = [
  {
    name: "Electronics",
    icon: Laptop,
    categories: ["smartphones", "laptops", "tablets", "mobile-accessories"],
  },
  {
    name: "Clothing",
    icon: Shirt,
    categories: [
      "mens-shirts",
      "mens-shoes",
      "tops",
      "womens-dresses",
      "womens-shoes",
    ],
  },
  {
    name: "Furniture",
    icon: Sofa,
    categories: ["furniture", "home-decoration"],
  },
  {
    name: "Home",
    icon: House,
    categories: ["kitchen-accessories", "groceries", "skin-care"],
  },
  {
    name: "Sports",
    icon: Dumbbell,
    categories: ["sports-accessories", "motorcycle", "vehicle"],
  },
  {
    name: "Accessories",
    icon: Gem,
    categories: [
      "sunglasses",
      "womens-bags",
      "womens-jewellery",
      "mens-watches",
      "womens-watches",
      "fragrances",
      "beauty",
    ],
  },
];

export default function Category() {
  const { products } = useContext(ProductContext);

  const categories = useMemo(() => {
    return categoryMap.map((category) => {
      const count = products.filter((product) =>
        category.categories.includes(product.category),
      ).length;

      return {
        name: category.name,
        icon: category.icon,
        count,
      };
    });
  }, [products]);

  return (
    <div className="px-4 pt-6 sm:px-6 md:px-10 lg:px-[10vw]">
      <h2 className="text-white text-2xl font-semibold mb-6">Shop by Category</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.name}
              className="bg-white rounded-2xl p-6 text-center shadow hover:shadow-xl transition duration-300 sm:p-8"
            >
              <div className="flex justify-center mb-4">
                <Icon size={24} className="text-orange-500" strokeWidth={2} />
              </div>

              <h3 className="text-xl font-semibold">{category.name}</h3>

              <p className="text-gray-500 mt-2">{category.count} Items</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
