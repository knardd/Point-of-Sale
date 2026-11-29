import React from "react";

const StatCard = ({
    icon: Icon,
    title,
    value,
    iconBgColor = "bg-blue-50",
    iconColor = "text-blue-600",
    isCurrency = false,
}) => {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center group hover:shadow-md transition-all duration-300">
            <div
                className={`w-10 h-10 ${iconBgColor} rounded-lg flex items-center justify-center mr-3 group-hover:scale-105 transition-transform duration-300`}
            >
                <Icon className={iconColor} size={20} />
            </div>
            <div className="flex-1">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                    {title}
                </p>
                <div className="flex items-center gap-1">
                    <p className="text-xl font-bold text-gray-800">
                        {isCurrency && (
                            <span className="text-xs font-medium text-gray-400 mr-0.5">
                                Rp
                            </span>
                        )}
                        {isCurrency
                            ? Math.round(Number(value)).toLocaleString("id-ID")
                            : value}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default StatCard;
