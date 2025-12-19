import { NextResponse } from "next/server";

export interface Match {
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

// Dummy data in memory
const dummyScores: Match[] = [
  {
    id: "1",
    tournament: "WTA - SINGLES: Australia Open, hard",
    player1: "Anindita R. (IDN)",
    player2: "Naomi O. (JPN)",
    score1: [2, 6, 6],
    score2: [0, 3, 1],
    result: "WIN",
    category: "singles",
    date: "2020-01-18",
  },
  {
    id: "2",
    tournament: "WTA - SINGLES: French Open, clay",
    player1: "Anindita R. (IDN)",
    player2: "Serena W. (USA)",
    score1: [1, 4, 3],
    score2: [2, 6, 6],
    result: "LOSE",
    category: "singles",
    date: "2020-05-25",
  },
  {
    id: "3",
    tournament: "WTA - SINGLES: Wimbledon, grass",
    player1: "Anindita R. (IDN)",
    player2: "Maria S. (RUS)",
    score1: [2, 7, 6],
    score2: [0, 5, 4],
    result: "WIN",
    category: "singles",
    date: "2020-07-10",
  },
  {
    id: "4",
    tournament: "WTA - DOUBLES: US Open, hard",
    player1: "Anindita R. / Sarah K. (IDN/USA)",
    player2: "Venus W. / Serena W. (USA)",
    score1: [1, 5, 4],
    score2: [2, 7, 6],
    result: "LOSE",
    category: "doubles",
    date: "2020-09-05",
  },
  {
    id: "5",
    tournament: "WTA - DOUBLES: Dubai Championships, hard",
    player1: "Anindita R. / Emma T. (IDN/GBR)",
    player2: "Caroline G. / Petra K. (DEN/CZE)",
    score1: [2, 6, 7],
    score2: [0, 3, 5],
    result: "WIN",
    category: "doubles",
    date: "2020-02-20",
  },
  {
    id: "6",
    tournament: "WTA - MIXED DOUBLES: Australian Open, hard",
    player1: "Anindita R. / John D. (IDN/AUS)",
    player2: "Kim C. / Andy M. (BEL/GBR)",
    score1: [2, 6, 6],
    score2: [1, 4, 3],
    result: "WIN",
    category: "mixed",
    date: "2020-01-25",
  },
  {
    id: "7",
    tournament: "WTA - MIXED DOUBLES: Roland Garros, clay",
    player1: "Anindita R. / Rafael N. (IDN/ESP)",
    player2: "Simona H. / David G. (ROU/BEL)",
    score1: [0, 3, 4],
    score2: [2, 6, 6],
    result: "LOSE",
    category: "mixed",
    date: "2020-06-02",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  // Filter by category if provided
  const filteredScores = category
    ? dummyScores.filter((match) => match.category === category)
    : dummyScores;

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return NextResponse.json({
    success: true,
    data: filteredScores,
    count: filteredScores.length,
  });
}
