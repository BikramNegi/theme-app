import { useTheme } from "../hooks/useTheme";
import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "../components/ProductCard";
import { Sidebar } from "../components/SideBar";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingMessage } from "../components/LoadingMessage";

export function Home() {
  const { themeConfig } = useTheme();
  const { products, loading, error } = useProducts();

  const getGridClasses = () => {
    switch (themeConfig.layout) {
      case "grid":
        return "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6";
      case "sidebar":
        return "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6";
      default:
        return "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6";
    }
  };

  const renderContent = () => {
    if (loading) {
      return <LoadingMessage message="Loading products..." />;
    }

    if (error) {
      return <ErrorMessage message={error} />;
    }

    return (
      <div className={getGridClasses()}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  };

  const mainContent = (
    <div className="space-y-12">
      <section className="text-center py-16">
        <div className="flex flex-col sm:flex-row items-center justify-center mb-6">
          <svg
            className="w-12 h-12 mb-4 sm:mb-0 sm:mr-4"
            style={{ color: themeConfig.colors.primary }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <h1
            className={`text-4xl md:text-5xl lg:text-6xl font-bold ${
              themeConfig.layout === "grid" ? "xl:text-7xl" : ""
            }`}
            style={{
              color: themeConfig.colors.text,
              fontFamily: themeConfig.fonts.primary,
            }}
          >
            Welcome to ThemeApp
          </h1>
        </div>
        <p
          className={`text-lg lg:text-xl max-w-2xl mx-auto px-4 leading-relaxed ${
            themeConfig.layout === "grid" ? "lg:text-2xl max-w-4xl" : ""
          }`}
          style={{
            color: themeConfig.colors.textSecondary,
            fontFamily: themeConfig.fonts.secondary,
          }}
        >
          Experience our amazing multi-theme interface with dynamic layouts,
          beautiful typography, and seamless theme switching across all devices.
        </p>
        <button
          className={`mt-8 px-8 py-4 rounded-lg font-semibold text-base transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95 ${
            themeConfig.layout === "grid" ? "lg:px-10 lg:py-5 lg:text-lg" : ""
          }`}
          style={{
            backgroundColor: themeConfig.colors.primary,
            color: "white",
            fontFamily: themeConfig.fonts.secondary,
          }}
        >
          Explore Products
        </button>
      </section>

      <section>
        <h2
          className={`text-2xl md:text-3xl font-bold mb-8 ${
            themeConfig.layout === "grid" ? "text-center lg:text-4xl" : ""
          }`}
          style={{
            color: themeConfig.colors.text,
            fontFamily: themeConfig.fonts.primary,
          }}
        >
          Featured Products
        </h2>
        {renderContent()}
      </section>
    </div>
  );

  if (themeConfig.layout === "sidebar") {
    return (
      <div className="flex">
        <Sidebar />
        <div className="flex-1 md:ml-64 p-6 lg:p-8 transition-all duration-300">
          {mainContent}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`container mx-auto px-4 py-8 ${
        themeConfig.layout === "grid" ? "max-w-7xl" : "max-w-6xl"
      }`}
    >
      {mainContent}
    </div>
  );
}
