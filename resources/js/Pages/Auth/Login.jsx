import { useState } from "react";
import InputError from "@/Components/UI/InputError";
import InputLabel from "@/Components/UI/InputLabel";
import { Head, useForm } from "@inertiajs/react";
import {
    User as UserIcon,
    Lock as LockIcon,
    Store,
    ArrowRight,
    CheckCircle2,
    Eye,
    EyeOff,
    ShieldCheck,
    Zap,
    TrendingUp,
    Sparkles,
} from "lucide-react";

export default function Login({ status }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        password: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 p-4 sm:p-6 lg:p-10 font-sans selection:bg-blue-600 selection:text-white">
            <Head title="Masuk - Point of Sale" />

            {/* Subtle background atmosphere */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-100/60 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-sky-100/50 rounded-full blur-3xl" />
            </div>

            {/* 2-BAR / 2-PANEL CONTAINER */}
            <div className="w-full max-w-5xl bg-white rounded-3xl sm:rounded-[28px] border border-slate-200/80 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08),0_1px_3px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col lg:flex-row relative z-10">
                
                {/* BAR 1 (LEFT): Visual & Brand Story (Clean Vibrant Blue) */}
                <div className="lg:w-5/12 bg-blue-600 p-8 sm:p-12 text-white relative overflow-hidden flex flex-col justify-between">
                    {/* Background accents */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                                backgroundSize: "24px 24px",
                            }}
                        />
                        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-blue-500/50 rounded-full blur-2xl" />
                        <div className="absolute top-1/4 -right-16 w-56 h-56 bg-indigo-500/30 rounded-full blur-2xl" />
                    </div>

                    {/* Brand Top Header */}
                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center">
                                <Store size={20} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-base font-bold tracking-tight">Point of Sale</h2>
                                <p className="text-[11px] text-blue-100/90 font-medium">Smart Terminal System</p>
                            </div>
                        </div>
                    </div>

                    {/* Clean Value Highlights */}
                    <div className="relative z-10 my-10 lg:my-0 space-y-6">
                        <div className="space-y-2">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-semibold text-blue-50">
                                <Sparkles size={13} className="text-amber-300" />
                                <span>Modern & Terstruktur</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                                Manajemen Kasir & Toko yang Ringkas.
                            </h1>
                            <p className="text-blue-100/80 text-sm leading-relaxed">
                                Transaksi cepat, pencatatan otomatis, dan kontrol penuh operasional harian.
                            </p>
                        </div>

                        {/* Minimalist Stat / Feature pills */}
                        <div className="space-y-2.5 pt-1">
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
                                <div className="w-7 h-7 rounded-lg bg-blue-500/50 flex items-center justify-center text-blue-100">
                                    <Zap size={15} />
                                </div>
                                <span className="text-xs font-medium text-white">
                                    Sistem checkout kasir instan & akurat
                                </span>
                            </div>

                            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
                                <div className="w-7 h-7 rounded-lg bg-blue-500/50 flex items-center justify-center text-blue-100">
                                    <TrendingUp size={15} />
                                </div>
                                <span className="text-xs font-medium text-white">
                                    Laporan penjualan otomatis per shift
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Indicator */}
                    <div className="relative z-10 pt-4 border-t border-white/15 flex items-center gap-2 text-blue-100 text-xs font-medium">
                        <ShieldCheck size={16} className="text-blue-200" />
                        <span>Keamanan terenkripsi standar retail</span>
                    </div>
                </div>

                {/* BAR 2 (RIGHT): Clean Minimalist White Login Form */}
                <div className="lg:w-7/12 p-8 sm:p-12 lg:p-14 flex flex-col justify-between bg-white">
                    <div className="max-w-md w-full mx-auto space-y-7 my-auto">
                        {/* Header */}
                        <div>
                            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1 block">
                                Terminal Masuk
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                                Masuk ke Akun
                            </h2>
                            <p className="text-slate-500 text-sm mt-1.5">
                                Masukkan kredensial akun Anda untuk mengakses sistem.
                            </p>
                        </div>

                        {status && (
                            <div className="p-3.5 rounded-xl bg-emerald-50 text-xs font-semibold text-emerald-700 border border-emerald-200 flex items-center gap-2.5">
                                <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
                                <span>{status}</span>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-5">
                            {/* Username Input */}
                            <div>
                                <InputLabel
                                    htmlFor="name"
                                    value="Username"
                                    className="text-slate-700 font-semibold text-xs mb-1.5 block"
                                />
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                        <UserIcon size={18} />
                                    </div>
                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        className="w-full pl-10 pr-4 py-3 text-sm text-slate-900 bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 transition-all duration-200 outline-none placeholder:text-slate-400"
                                        autoComplete="username"
                                        autoFocus
                                        onChange={(e) => setData("name", e.target.value)}
                                        placeholder="Ketik username"
                                        required
                                    />
                                </div>
                                <InputError
                                    message={errors.name}
                                    className="mt-1.5 text-xs text-rose-600 font-medium"
                                />
                            </div>

                            {/* Password Input */}
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <InputLabel
                                        htmlFor="password"
                                        value="Password"
                                        className="text-slate-700 font-semibold text-xs block"
                                    />
                                </div>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                        <LockIcon size={18} />
                                    </div>
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={data.password}
                                        className="w-full pl-10 pr-11 py-3 text-sm text-slate-900 bg-slate-50/70 hover:bg-white focus:bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 transition-all duration-200 outline-none placeholder:text-slate-400"
                                        autoComplete="current-password"
                                        onChange={(e) => setData("password", e.target.value)}
                                        placeholder="Ketik password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                                        tabIndex={-1}
                                        aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                <InputError
                                    message={errors.password}
                                    className="mt-1.5 text-xs text-rose-600 font-medium"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full flex items-center justify-center gap-2 py-3 px-5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-blue-600/35 hover:-translate-y-0.5 active:translate-y-0 text-sm font-semibold tracking-wide transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
                                >
                                    {processing ? (
                                        <>
                                            <span className="inline-block animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                                            <span>Memproses...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Masuk ke Sistem</span>
                                            <ArrowRight size={16} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Bottom copyright / version */}
                    <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-slate-400 text-xs">
                        <span>&copy; {new Date().getFullYear()} Point of Sale</span>
                        <span>Terminal Retail &bull; v1.0</span>
                    </div>
                </div>

            </div>
        </div>
    );
}
