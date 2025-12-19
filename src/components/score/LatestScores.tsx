"use client";
import React, { useState, useEffect } from "react";

type TabType = "singles" | "doubles" | "mixed";

interface Match {
    id: string;
    tournament: string;
    player1: string;
    player2: string;
    score1: number[];
    score2: number[];
    result: "WIN" | "LOSE";
    category: "singles" | "doubles" | "mixed";
    date: string;
}

export default function LatestScores() {
    const [activeTab, setActiveTab] = useState<TabType>("singles");
    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchScores = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(`/api/scores?category=${activeTab}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch scores");
                }
                const data = await response.json();
                setMatches(data.data || []);
            } catch (err) {
                setError(err instanceof Error ? err.message : "An error occurred");
                setMatches([]);
            } finally {
                setLoading(false);
            }
        };

        fetchScores();
    }, [activeTab]);

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] max-w-[400px]">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-[12px] font-bold text-gray-900 dark:text-white">
                    Latest Scores
                </h2>
                <button className="text-[15px] font-medium text-[#276BF0] hover:text-brand-600">
                    View All
                </button>
            </div>

            <div className="mb-6 flex gap-4 border-b border-gray-200 dark:border-gray-800">
                <button
                    onClick={() => setActiveTab("singles")}
                    className={`p-2 text-[15px] font-medium transition-colors rounded-[5px] ${activeTab === "singles"
                        ? "bg-[#DCFAF8] text-[#16DBCC]"
                        : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        }`}
                >
                    Singles
                </button>
                <button
                    onClick={() => setActiveTab("doubles")}
                    className={`p-2 text-[15px] font-medium transition-colors rounded-[5px] ${activeTab === "doubles"
                        ? "bg-[#DCFAF8] text-[#16DBCC]"
                        : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        }`}
                >
                    Doubles
                </button>
                <button
                    onClick={() => setActiveTab("mixed")}
                    className={`p-2 text-[15px] font-medium transition-colors rounded-[5px] ${activeTab === "mixed"
                        ? "bg-[#DCFAF8] text-[#16DBCC]"
                        : "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        }`}
                >
                    Mixed Doubles
                </button>
            </div>

            <div className="space-y-4">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-brand-500 dark:border-gray-700"></div>
                    </div>
                ) : error ? (
                    <div className="py-8 text-center text-red-500">
                        Error: {error}
                    </div>
                ) : matches.length > 0 ? (
                    matches.map((match) => (
                        <div key={match.id} className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />
                                    <path
                                        d="M8 4V8L10.5 10.5"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                {match.tournament}
                            </div>

                            <div className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4 dark:bg-gray-800/50">
                                <div className="flex-1">
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {match.player1}
                                        </span>
                                        <div className="flex gap-2">
                                            {match.score1.map((score, idx) => (
                                                <span
                                                    key={idx}
                                                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white font-semibold text-gray-900 dark:bg-gray-700 dark:text-white"
                                                >
                                                    {score}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {match.player2}
                                        </span>
                                        <div className="flex gap-2">
                                            {match.score2.map((score, idx) => (
                                                <span
                                                    key={idx}
                                                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-white font-semibold text-gray-900 dark:bg-gray-700 dark:text-white"
                                                >
                                                    {score}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <span
                                        className={`rounded-lg px-3 py-1 text-xs font-semibold ${match.result === "WIN"
                                            ? "bg-yellow-100 text-yellow-700"
                                            : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {match.result}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-8 text-center text-gray-400">
                        No matches available
                    </div>
                )}
            </div>
        </div>
    );
}
