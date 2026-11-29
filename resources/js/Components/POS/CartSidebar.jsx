import React from "react";
import { ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { formatCurrency } from "@/Utils/format";
import CartItem from "./CartItem";

export default function CartSidebar({
    cart,
    onUpdateQty,
    onRemove,
    onResetCart,
    onPayClick,
    subtotal,
    taxAmount,
    taxPercentage,
    total,
    processing,
}) {
    const cartCount = cart.reduce((a, i) => a + i.qty, 0);

    return (
        <div className="w-[300px] bg-white border-l border-gray-100 flex flex-col shrink-0 z-30 shadow-[-10px_0_20px_rgba(0,0,0,0.01)]">
            {/* Cart Header */}
            <div className="px-4 py-3 border-b border-gray-50 flex justify-between items-center bg-white sticky top-0 z-10">
                <div className="flex flex-col">
                    <h2 className="text-[14px] font-bold text-gray-900 flex items-center gap-1.5">
                        <ShoppingBag className="w-4 h-4 text-primary" />
                        Pesanan
                    </h2>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-0.5">
                        {cartCount} Items
                    </span>
                </div>
                {cart.length > 0 && (
                    <button
                        onClick={onResetCart}
                        className="p-1 text-gray-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                        title="Reset"
                    >
                        <Trash2 className="w-3 h-3" />
                    </button>
                )}
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-3 py-1 custom-scrollbar">
                {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center px-4 opacity-40">
                        <ShoppingBag className="w-8 h-8 text-gray-200 mb-2" />
                        <p className="text-[10px] font-bold text-gray-400">
                            Keranjang Kosong
                        </p>
                    </div>
                ) : (
                    cart.map((item) => (
                        <CartItem
                            key={item.id}
                            item={item}
                            onUpdateQty={onUpdateQty}
                            onRemove={onRemove}
                        />
                    ))
                )}
            </div>

            {/* Summary & Checkout */}
            <div className="px-4 py-4 border-t border-gray-100 bg-white">
                <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center text-[11px] font-bold text-gray-500">
                        <span>Subtotal</span>
                        <span className="text-gray-800">
                            {formatCurrency(subtotal)}
                        </span>
                    </div>

                    <div className="flex justify-between items-center text-[11px] font-bold text-gray-500">
                        <span>PPN ({taxPercentage}%)</span>
                        <span className="text-gray-800">
                            {formatCurrency(taxAmount)}
                        </span>
                    </div>

                    {/* Separator Line */}
                    <div className="pt-1.5 border-t border-dashed border-gray-200 mt-1" />

                    <div className="flex justify-between items-center pt-1">
                        <span className="text-[12px] font-black text-gray-900 uppercase tracking-tight">
                            Total Bayar
                        </span>
                        <span className="text-primary text-[18px] font-black leading-none">
                            {formatCurrency(total)}
                        </span>
                    </div>
                </div>

                <button
                    disabled={cart.length === 0 || processing}
                    onClick={onPayClick}
                    className="group w-full py-3 bg-primary text-primary-text rounded-xl font-bold text-[14px] hover:bg-primary-hover active:scale-[0.98] disabled:bg-gray-100 disabled:text-gray-300 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                    Checkout
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
            </div>
        </div>
    );
}
