"use client";

import { useTheme } from "../hooks/useTheme";
import type { Product } from "../types";

interface ProductCardProps {
  readonly product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { themeConfig } = useTheme();

  return (
    <div
      className="rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105 group"
      style={{
        backgroundColor: themeConfig.colors.surface,
        border: `1px solid ${themeConfig.colors.border}`,
      }}
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={product.thumbnail || "/placeholder.svg"}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <h3
          className="font-semibold text-lg mb-2 line-clamp-2"
          style={{
            color: themeConfig.colors.text,
            fontFamily: themeConfig.fonts.secondary,
          }}
        >
          {product.title}
        </h3>
        <p
          className="text-sm mb-3 line-clamp-2 leading-relaxed"
          style={{ color: themeConfig.colors.textSecondary }}
        >
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-2xl font-bold"
            style={{ color: themeConfig.colors.primary }}
          >
            ${product.price.toFixed(2)}
          </span>
        </div>
        <button
          className="w-full py-3 px-4 rounded-lg font-medium text-base transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95"
          style={{
            backgroundColor: themeConfig.colors.primary,
            color: "white",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
