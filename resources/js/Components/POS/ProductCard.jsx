import React from "react";
import { Plus } from "lucide-react";
import { formatCurrency } from "@/Utils/format";

export default function ProductCard({ product, onAdd }) {
    const isOutOfStock = product.stock <= 0;

    const getStockStatus = (stock) => {
        if (stock <= 10)
            return {
                bg: "bg-rose-50",
                text: "text-rose-600",
                border: "border-rose-100",
            };
        if (stock <= 20)
            return {
                bg: "bg-amber-50",
                text: "text-amber-600",
                border: "border-amber-100",
            };
        return {
            bg: "bg-emerald-50",
            text: "text-emerald-600",
            border: "border-emerald-100",
        };
    };

    const stockStatus = getStockStatus(product.stock);

    return (
        <button
            disabled={isOutOfStock}
            onClick={() => onAdd(product)}
            className={`group relative bg-white rounded-2xl border border-gray-100 transition-all text-left overflow-hidden flex flex-col h-full ${
                isOutOfStock
                    ? "opacity-60 cursor-not-allowed grayscale"
                    : "hover:border-primary/40 hover:shadow-md hover:shadow-primary/10 active:scale-[0.98]"
            }`}
        >
            {/* Product Image */}
            <div className="relative aspect-square w-full bg-gray-50 overflow-hidden border-b border-gray-50">
                <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Out of Stock Overlay */}
                {isOutOfStock && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center p-2 text-center">
                        <span className="bg-rose-600 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest shadow-lg">
                            Habis
                        </span>
                    </div>
                )}
            </div>

            {/* Product Info */}
            <div className="p-3 flex flex-col flex-1 justify-between gap-2">
                <div className="space-y-2">
                    {/* Stock Badge - Below Image */}
                    {!isOutOfStock && (
                        <div className="flex">
                            <span
                                className={`${stockStatus.bg} ${stockStatus.text} ${stockStatus.border} border text-[9px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1`}
                            >
                                <div
                                    className={`w-1 h-1 rounded-full ${stockStatus.text.replace("text", "bg")}`}
                                ></div>
                                Stok: {product.stock}
                            </span>
                        </div>
                    )}

                    <div>
                        <h3 className="font-bold text-gray-800 text-xs leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                            {product.name}
                        </h3>
                        <p className="text-[10px] text-gray-400 font-medium mt-0.5">
                            {product.category?.name || "Tanpa Kategori"}
                        </p>
                    </div>
                </div>

                <div className="flex justify-between items-center mt-auto">
                    <span className="text-[13px] font-black text-gray-900 tracking-tight">
                        {formatCurrency(product.price)}
                    </span>
                    {!isOutOfStock && (
                        <div className="w-6 h-6 rounded-lg bg-secondary text-secondary-text group-hover:bg-primary group-hover:text-primary-text flex items-center justify-center transition-all shadow-sm border border-secondary-hover group-hover:border-primary">
                            <Plus className="w-4 h-4" />
                        </div>
                    )}
                </div>
            </div>
        </button>
    );
}
