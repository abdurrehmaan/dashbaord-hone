"use client";
import React from "react";
import Image from "next/image";
import { Avatar, Avatar1, CalendarImage } from "@/assets/images";
import Calendar from "../calendar/Calendar";

interface Player {
    name: string;
    country: string;
    avatar: string;
}

interface NextMatchProps {
    date: string;
    player1: Player;
    player2: Player;
}

export default function NextMatch({ date, player1, player2 }: NextMatchProps) {
    return (
        <div className="bg-white rounded-2xl shadow-sm p-6 w-full max-w-xl">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-[#353E6C] font-semibold text-[20px]">Your Next Match</h2>
                <div className="flex items-center gap-2 text-[#9ca3af] text-[12px]">
                    <span className="text-[#BACCFD] text-[12px]">18 Januay 2020</span>
                    <Image src={CalendarImage} alt="Calendar" className="w-4 h-4" />
                </div>
            </div>

            <div className="flex items-center justify-center gap-4">
                <div className="flex items-center gap-4">
                    <div className="text-left">
                        <h3 className="text-[#1e2a5e] font-bold text-xl">Naomi O.</h3>
                        <p className="text-[#BACCFD] text-[10px]">Japan</p>
                    </div>

                    <div className="w-20 h-20 rounded-2xl bg-[#f5e6c8] flex items-center justify-center overflow-hidden">
                        <Image src={Avatar1} alt="Avatar1" className="w-20 h-20" />
                    </div>
                </div>

                <span className="text-[#1657FF] font-bold text-2xl mx-2">:</span>

                <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-[#f5e6c8] flex items-center justify-center overflow-hidden">
                        <Image src={Avatar1} alt="Avatar1" className="w-20 h-20" />
                    </div>
                    <div className="text-left">
                        <h3 className="text-[#1e2a5e] font-bold text-xl">Anindita R.</h3>
                        <p className="text-[#BACCFD] text-[10px]">Indonesia</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
