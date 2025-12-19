import { Metadata } from "next";
import React from "react";
import NextMatch from "@/components/score/NextMatch";
import StatisticChart from "@/components/score/StatisticChart";
import GlobalStatistic from "@/components/score/GlobalStatistic";
import Rankings from "@/components/score/Rankings";
import PlayerProfile from "@/components/score/PlayerProfile";
import LatestScores from "@/components/score/LatestScores";

export const metadata: Metadata = {
    title: "Next.js Score ",
    description:
        "This is Next.js Score page",
};

export default function Score() {
    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left Column */}
            <div className="space-y-3 lg:col-span-2">
                <NextMatch
                    date="18 January 2020"
                    player1={{
                        name: "Naomi O.",
                        country: "Japan",
                        avatar: "/images/user/user-01.png",
                    }}
                    player2={{
                        name: "Anindita R.",
                        country: "Indonesia",
                        avatar: "/images/user/user-02.png",
                    }}
                />
                <h2 className="mb-6 text-[20px] font-bold text-gray-900 dark:text-white">
                    Statistic
                </h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>

                        <StatisticChart />
                    </div>
                    <div>

                        <GlobalStatistic />
                    </div>
                </div>

                <Rankings />

            </div>

            {/* Right Column */}
            <div className="lg:col-span-1 gap-6">
                <div>
                    <PlayerProfile
                        name="Anindita Rahmawati"
                        country="Indonesia"
                        flag="🇮🇩"
                        age={27}
                        birth="24 - 02 - 1993"
                        sex="Women"
                        wta={10}
                    />
                </div>

                <div className="mt-6">
                    <LatestScores />
                </div>
            </div>
        </div>
    );
}
