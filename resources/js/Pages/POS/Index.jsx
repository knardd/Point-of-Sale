import React, { useState } from "react";
import { router, usePage } from "@inertiajs/react";
import { Soup, Search } from "lucide-react";
import { useCart } from "@/Hooks/useCart";
import Alert from "@/Components/UI/Alert";
import TopBar from "@/Components/Layout/TopBar";
import CategoryTabs from "@/Components/POS/CategoryTabs";
import ProductCard from "@/Components/POS/ProductCard";
import CartSidebar from "@/Components/POS/CartSidebar";
import PaymentModal from "@/Components/POS/PaymentModal";
import SuccessScreen from "@/Components/POS/SuccessScreen";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function App({
    products = [],
    categories = [],
    expectedCash = 0,
}) {
    const { flash = {}, auth } = usePage().props;
    const isAdmin = auth?.user?.role === "admin";

    const [activeTab, setActiveTab] = useState("all");
    const [search, setSearch] = useState("");
    const [processing, setProcessing] = useState(false);

    // Cart Logic via Hook
    const {
        cart,
        setCart,
        subtotal,
        taxAmount,
        taxPercentage,
        total,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
    } = useCart([]);

    // State Payment Modal
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [showSuccessScreen, setShowSuccessScreen] = useState(false);
    const [lastTransaction, setLastTransaction] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState("cash");
    const [amountPaid, setAmountPaid] = useState("");

    const filteredProducts = products.filter((p) => {
        const categoryName = p.category?.name || p.category || "";
        const matchTab =
            activeTab === "all" || categoryName.toLowerCase() === activeTab;
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchTab && matchSearch;
    });

    const changeAmount = amountPaid ? Number(amountPaid) - total : 0;

    const submitTransaction = () => {
        if (paymentMethod === "cash" && Number(amountPaid) < total) {
            alert("Uang pembayaran kurang!");
            return;
        }

        setProcessing(true);

        const payload = {
            cart,
            payment_method: paymentMethod,
            amount_paid:
                paymentMethod === "cash" ? parseFloat(amountPaid) : total,
            subtotal,
            tax_percentage: taxPercentage,
            tax_amount: taxAmount,
            total_price: total,
        };

        router.post(route("pos.store"), payload, {
            preserveScroll: true,
            onSuccess: () => {
                setLastTransaction({
                    cart: [...cart],
                    subtotal,
                    taxPercentage,
                    taxAmount,
                    total,
                    amountPaid: payload.amount_paid,
                    changeAmount,
                    paymentMethod: payload.payment_method,
                });
                setProcessing(false);
                setShowPaymentModal(false);
                setShowSuccessScreen(true);
                setCart([]);
                setAmountPaid("");
            },
            onError: () => {
                setProcessing(false);
            },
        });
    };

    const POSContent = (
        <div className={`flex w-full bg-white overflow-hidden font-sans selection:bg-secondary selection:text-secondary-text ${isAdmin ? 'h-[calc(100vh-64px)]' : 'h-screen'}`}>
            {/* LEFT: Product Area */}
            <div className="flex-1 flex flex-col overflow-hidden relative border-r border-gray-100/60">
                {!isAdmin && (
                    <TopBar
                        search={search}
                        onSearchChange={setSearch}
                        isAdmin={isAdmin}
                        expectedCash={expectedCash}
                    />
                )}

                <Alert type="error" message={flash?.error} />

                <div className="flex-1 flex flex-col overflow-hidden">
                    <CategoryTabs
                        categories={categories}
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                    />

                    {/* Product Grid */}
                    <div className="flex-1 overflow-y-auto px-3 py-3 custom-scrollbar bg-slate-50/30">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2.5">
                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onAdd={addToCart}
                                />
                            ))}
                        </div>
                        {filteredProducts.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                                <div className="w-12 h-12 bg-gray-50/50 rounded-xl flex items-center justify-center mb-3 border border-gray-100">
                                    <Soup className="w-6 h-6 text-gray-200" />
                                </div>
                                <span className="text-mini font-bold tracking-tight text-gray-500">
                                    Menu tidak ditemukan
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* RIGHT: Cart Sidebar */}
            <CartSidebar
                cart={cart}
                onUpdateQty={updateQty}
                onRemove={removeFromCart}
                onResetCart={clearCart}
                onPayClick={() => setShowPaymentModal(true)}
                subtotal={subtotal}
                taxAmount={taxAmount}
                taxPercentage={taxPercentage}
                total={total}
                processing={processing}
            />

            {/* PAYMENT MODAL */}
            <PaymentModal
                isOpen={showPaymentModal}
                subtotal={subtotal}
                taxAmount={taxAmount}
                taxPercentage={taxPercentage}
                total={total}
                paymentMethod={paymentMethod}
                onPaymentMethodChange={setPaymentMethod}
                amountPaid={amountPaid}
                onAmountPaidChange={setAmountPaid}
                changeAmount={changeAmount}
                onConfirm={submitTransaction}
                onClose={() => setShowPaymentModal(false)}
                processing={processing}
            />

            {/* Success Animation Screen */}
            <SuccessScreen
                isOpen={showSuccessScreen}
                onClose={() => setShowSuccessScreen(false)}
                transactionData={lastTransaction}
            />
        </div>
    );

    if (isAdmin) {
        return (
            <AuthenticatedLayout
                fullWidth
                header={
                    <div className="max-w-md">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Search size={14} />
                            </div>
                            <input
                                type="text"
                                placeholder="Cari menu di sini..."
                                className="w-full pl-9 pr-4 py-1.5 bg-gray-50 border-gray-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all outline-none"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                }
            >
                {POSContent}
            </AuthenticatedLayout>
        );
    }

    return POSContent;
}
