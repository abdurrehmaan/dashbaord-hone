"use client";
import React from "react";
import Image from "next/image";
import { Human, Avatar1, Flag } from "@/assets/images";

interface PlayerProfileProps {
    name: string;
    country: string;
    flag: string;
    age: number;
    birth: string;
    sex: string;
    wta: number;
}

export default function PlayerProfile({
    name,
    country,
    age,
    birth,
    sex,
    wta,
}: PlayerProfileProps) {
    return (
        <div className="relative w-full max-w-[400px] height-auto">
            {/* Main Card Container */}
            <div className="relative bg-white rounded-3xl shadow-sm overflow-hidden">
                {/* Purple Gradient Header */}
                <div className="relative bg-gradient-to-br from-[#a855f7] to-[#6366f1] px-6 pt-8 pb-24 rounded-t-3xl">
                    <h1 className="text-white text-4xl font-bold leading-tight">
                        Anindita
                        <br />
                        Rahmawati
                    </h1>
                    <div className="flex items-center gap-2 mt-3">
                        <Image src={Flag} alt="Country Flag" width={24} height={16} />
                        <span className="text-white text-[15px]">{country}</span>
                    </div>

                    <div className="absolute -bottom-px left-0 right-0 overflow-hidden">
                        <svg
                            viewBox="0 0 380 50"
                            className="block w-full h-auto"
                            preserveAspectRatio="none"
                        >
                            <path
                                d="M0 50V20C60 35 120 45 190 40C260 35 320 15 380 20V50H0Z"
                                fill="white"
                            />
                        </svg>
                    </div>

                </div>

                {/* White Content Section */}
                <div className="bg-white px-6 py-3">
                    <h2 className="text-[#353E6C] font-semibold text-[15px]">Biography</h2>

                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-xl overflow-hidden mb-4 border-2 border-purple-100">
                        <Image src={Avatar1} alt="Avatar1" className="w-14 h-14" />
                    </div>

                    {/* Bio Details */}
                    <div className="flex flex-col gap-[10px] text-[#353E6C] text-[12px]">
                        <p>
                            <span className="font-medium">Age :</span> {age}
                        </p>
                        <p>
                            <span className="font-medium">Birth :</span> {birth}
                        </p>
                        <p>
                            <span className="font-medium">Sex :</span> {sex}
                        </p>
                        <p>
                            <span className="font-medium">WTA :</span> {wta}
                        </p>
                    </div>

                    {/* Social Media */}
                    <div className="mt-2">
                        <div className="">
                            <h3 className="text-gray-800 font-semibold text-sm mb-3">Social Media</h3>
                            <div className="flex items-center gap-4">
                                <div className="flex gap-1">
                                    <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 hover:bg-white/30">
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="#BACCFD"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                        </svg>
                                    </button>
                                    <button className="flex h-8 w-8 items-center justify-center">
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="#BACCFD"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tennis Player Illustration - Positioned to overlap */}
            <div className="absolute -right-4 top-16 w-[350px] h-[485px] pointer-events-none">
                <Image src={Human} alt="Tennis Player Illustration" fill className="object-contain" />
            </div>
        </div>
    );
}
