"use client";
import React from "react";

export default function GlobalStatistic() {
    const wins = 23;
    const percentage = 75;

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
            <h2 className="mb-8 text-center text-[20px] font-semibold text-gray-900 dark:text-white">
                Global Statistic
            </h2>

            <div className="flex flex-col items-center">
                <div className="relative mb-6 flex h-48 w-48 items-center justify-center">
                    <svg
                        viewBox="0 0 220 220"
                        className="h-full w-full -rotate-90 transform"
                    >
                        {/* Orange */}
                        <circle
                            cx="110"
                            cy="110"
                            r="88"
                            stroke="#FFA726"
                            strokeWidth="40"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray="165 387"
                        />

                        {/* Red */}
                        <circle
                            cx="110"
                            cy="110"
                            r="88"
                            stroke="#EF5350"
                            strokeWidth="40"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray="138 414"
                            strokeDashoffset="-165"
                        />

                        {/* Purple */}
                        <circle
                            cx="110"
                            cy="110"
                            r="88"
                            stroke="#7E57C2"
                            strokeWidth="40"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray="83 469"
                            strokeDashoffset="-303"
                        />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="text-[20px] font-bold text-gray-900 dark:text-white">
                            {wins} Wins
                        </div>
                        <div className="text-[15px] text-gray-400">({percentage}%)</div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-sm bg-purple-500"></div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-sm bg-red-400"></div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-sm bg-orange-400"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
