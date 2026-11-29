import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatCurrency } from "@/Utils/format";

export default function CartItem({ item, onUpdateQty, onRemove }) {
    return (
        <div className="group relative flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors px-1 -mx-1 rounded-lg">
            {/* Item Thumbnail */}
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 flex-shrink-0">
                <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex flex-col">
                    <span className="font-bold text-gray-800 text-[10px] leading-tight truncate">
                        {item.name}
                    </span>
                    <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-[9px] text-gray-400 font-bold uppercase">
                            {formatCurrency(item.price)}
                        </span>
                        <span className="text-[9px] font-black text-primary/60">
                            × {item.qty}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-end gap-1.5">
                {/* Total Price & Delete */}
                <div className="flex items-center gap-2">
                    <span className="font-black text-gray-900 text-[10px] tracking-tight leading-none">
                        {formatCurrency(item.qty * item.price, false)}
                    </span>
                    <button
                        onClick={() => onRemove(item.id)}
                        className="p-1 text-rose-500 hover:bg-rose-50 rounded-md transition-colors group"
                        title="Hapus item"
                    >
                        <Trash2
                            size={12}
                            strokeWidth={2.5}
                            className="shrink-0"
                        />
                    </button>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center bg-white border border-gray-100 rounded-md overflow-hidden h-5 shadow-sm">
                    <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="w-4 h-full flex items-center justify-center text-gray-400 hover:text-primary hover:bg-secondary transition-all"
                    >
                        <Minus className="w-2 h-2" />
                    </button>
                    <span className="w-4 text-center font-black text-[9px] text-gray-900 leading-none">
                        {item.qty}
                    </span>
                    <button
                        disabled={item.qty >= item.stock}
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="w-4 h-full flex items-center justify-center text-gray-400 hover:text-primary hover:bg-secondary transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                    >
                        <Plus className="w-2 h-2" />
                    </button>
                </div>
            </div>
        </div>
    );
}
