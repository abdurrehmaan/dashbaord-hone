"use client";
import { ArrowUp, ArrowDown } from "lucide-react"





export default function Rankings() {
    return (
        <div className="w-full max-w-3xl">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Rankings</h2>

            <div className="flex gap-4">
                {/* Singles Card */}
                <div className="relative flex-1 bg-gradient-to-br from-pink-500 to-rose-400 rounded-2xl p-4 overflow-hidden min-h-[120px]">
                    {/* Decorative circles */}
                    <div className="absolute top-4 right-8 w-20 h-20 rounded-full border-2 border-pink-300/30" />
                    <div className="absolute -bottom-4 right-0 w-24 h-24 rounded-full bg-pink-400/30" />

                    <span className="text-white/90 text-sm font-medium">Singles</span>
                    <div className="flex items-center gap-1 mt-6">
                        <span className="text-white text-3xl font-bold">18</span>
                        <ArrowUp className="w-5 h-5 text-white" strokeWidth={2.5} />
                    </div>
                </div>

                {/* Doubles Card */}
                <div className="relative flex-1 bg-gradient-to-br from-amber-400 to-orange-400 rounded-2xl p-4 overflow-hidden min-h-[120px]">
                    {/* Decorative circles */}
                    <div className="absolute top-2 left-1/3 w-16 h-16 rounded-full bg-orange-300/40" />
                    <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-orange-300/50" />
                    <div className="absolute -bottom-6 left-1/4 w-24 h-24 rounded-full bg-amber-300/40" />

                    <span className="text-slate-700 text-sm font-medium">Doubles</span>
                    <div className="flex items-center gap-1 mt-6">
                        <span className="text-slate-700 text-3xl font-bold">20</span>
                        <ArrowUp className="w-5 h-5 text-slate-700" strokeWidth={2.5} />
                    </div>
                </div>

                {/* Mixed Doubles Card */}
                <div className="relative flex-1 bg-gradient-to-br from-indigo-800 to-indigo-700 rounded-2xl p-4 overflow-hidden min-h-[120px]">
                    {/* Decorative circles */}
                    <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-indigo-500/30" />
                    <div className="absolute bottom-2 right-12 w-20 h-20 rounded-full bg-indigo-400/20" />

                    <span className="text-white/90 text-sm font-medium">Mixed Doubles</span>
                    <div className="flex items-center gap-1 mt-6">
                        <span className="text-white text-3xl font-bold">16</span>
                        <ArrowDown className="w-5 h-5 text-white/80" strokeWidth={2.5} />
                    </div>
                </div>
            </div>
        </div>
    );
}
