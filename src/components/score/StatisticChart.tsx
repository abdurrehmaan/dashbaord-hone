"use client";
import React, { useState } from "react";

interface DataPoint {
  month: string;
  value1: number;
  value2: number;
}

const data: DataPoint[] = [
  { month: "01", value1: 65, value2: 45 },
  { month: "02", value1: 85, value2: 35 },
  { month: "03", value1: 55, value2: 65 },
  { month: "04", value1: 75, value2: 55 },
  { month: "05", value1: 45, value2: 75 },
  { month: "06", value1: 95, value2: 25 },
  { month: "07", value1: 55, value2: 45 },
  { month: "08", value1: 75, value2: 65 },
  { month: "09", value1: 85, value2: 55 },
  { month: "10", value1: 65, value2: 75 },
];

export default function StatisticChart() {
  const [year, setYear] = useState(2019);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]" style={{height:"345px", padding: "43px 11px"}}>
    

      <div className="mb-6 flex items-center justify-center gap-8">
        <button
          onClick={() => setYear(year - 1)}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <span className="text-2xl font-bold text-gray-900 dark:text-white">
          {year}
        </span>
        <button
          onClick={() => setYear(year + 1)}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="flex items-end justify-between gap-2 px-4" style={{ height: "200px" }}>
        {data.map((item, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full items-end justify-center gap-1" style={{ height: "160px" }}>
              <div
                className="w-2 rounded-t-full bg-gradient-to-t from-pink-500 to-pink-400"
                style={{ height: `${item.value2}%` }}
              ></div>
              <div
                className="w-2 rounded-t-full bg-gradient-to-t from-blue-600 to-blue-500"
                style={{ height: `${item.value1}%` }}
              ></div>
            </div>
            <span className="text-xs text-gray-400">{item.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
