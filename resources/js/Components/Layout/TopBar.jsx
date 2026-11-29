import React, { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import {
    Search,
    LogOut,
    ChevronDown,
    Store,
} from "lucide-react";
import Dropdown from "@/Components/UI/Dropdown";

export default function TopBar({
    search,
    onSearchChange,
    isAdmin,
    expectedCash = 0,
}) {
    const { auth } = usePage().props;

    return (
        <div className="bg-white border-b border-gray-100 px-4 py-2 flex items-center justify-between sticky top-0 z-40">
            {/* LEFT SIDE: LOGO */}
            <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center text-primary-text shadow-sm group-hover:bg-primary-hover transition-colors">
                    <Store className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                    <h1 className="text-[13px] font-bold tracking-tight leading-none text-gray-900">
                        Point of Sale
                    </h1>
                    <span className="text-[8px] text-gray-400 font-bold uppercase tracking-wider mt-0.5 leading-none">
                        Terminal
                    </span>
                </div>
            </div>

            {/* MIDDLE: SEARCH */}
            <div className="flex-1 max-w-xs mx-4">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-400">
                        <Search size={12} />
                    </div>
                    <input
                        type="text"
                        placeholder="Cari menu..."
                        className="w-full pl-8 pr-3 py-1.25 bg-gray-50 border-transparent rounded-lg text-[11px] font-medium focus:ring-2 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all outline-none placeholder:text-gray-400 border shadow-none h-8"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            </div>

            {/* RIGHT SIDE: USER MENU */}
            <div className="flex items-center gap-2">
                <Dropdown>
                    <Dropdown.Trigger>
                        <button className="flex items-center gap-2 px-2 py-1 hover:bg-gray-50 rounded-lg transition-colors group outline-none">
                            <div className="w-6 h-6 bg-secondary text-secondary-text rounded-md flex items-center justify-center font-bold text-[10px]">
                                {auth?.user?.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="text-left hidden sm:block">
                                <p className="text-[10px] font-bold text-gray-700 leading-none">
                                    {auth?.user?.name}
                                </p>
                            </div>
                            <ChevronDown
                                size={10}
                                className="text-gray-400 group-hover:text-primary transition-colors"
                            />
                        </button>
                    </Dropdown.Trigger>

                    <Dropdown.Content
                        width="40"
                        contentClasses="py-1 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                    >
                        <div className="px-3 py-2 border-b border-gray-50 bg-gray-50/20 mb-1">
                            <p className="text-[11px] font-bold text-gray-800 truncate">
                                {auth?.user?.name}
                            </p>
                            <p className="text-[9px] font-medium text-gray-500 truncate mt-0.5">
                                {auth?.user?.email}
                            </p>
                        </div>

                        <Link
                            href={route("logout")}
                            method="post"
                            as="button"
                            className="flex items-center gap-2 w-full px-3 py-1.5 text-[10px] font-bold text-rose-500 hover:bg-rose-50 transition-colors text-left"
                        >
                            <LogOut size={12} />
                            Keluar
                        </Link>
                    </Dropdown.Content>
                </Dropdown>
            </div>
        </div>
    );
}
