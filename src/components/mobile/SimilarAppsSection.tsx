"use client";

import { Star } from "lucide-react";

interface SimilarApp {
  id: number;
  name: string;
  rating: number;
  icon: string;
  backgroundColor: string;
}

export default function SimilarAppsSection() {
  const similarApps: SimilarApp[] = [
    {
      id: 1,
      name: "Aviator",
      rating: 4.9,
      icon: "/placeholder.svg?height=120&width=120&text=AVIATOR",
      backgroundColor: "bg-gradient-to-br from-red-600 to-red-800",
    },
    {
      id: 2,
      name: "Teenpatti",
      rating: 4.7,
      icon: "/placeholder.svg?height=120&width=120&text=TEENPATTI",
      backgroundColor: "bg-gradient-to-br from-red-400 to-orange-500",
    },
    {
      id: 3,
      name: "7 Up Down",
      rating: 4.0,
      icon: "/placeholder.svg?height=120&width=120&text=7+UP+DOWN",
      backgroundColor: "bg-gradient-to-br from-purple-500 to-purple-700",
    },
    {
      id: 4,
      name: "Slot Games",
      rating: 4.0,
      icon: "/placeholder.svg?height=120&width=120&text=SLOT+GAMES",
      backgroundColor: "bg-gradient-to-br from-purple-600 to-pink-600",
    },
    {
      id: 5,
      name: "Rummy",
      rating: 4.5,
      icon: "/placeholder.svg?height=120&width=120&text=RUMMY",
      backgroundColor: "bg-gradient-to-br from-green-500 to-green-700",
    },
    {
      id: 6,
      name: "Poker",
      rating: 4.3,
      icon: "/placeholder.svg?height=120&width=120&text=POKER",
      backgroundColor: "bg-gradient-to-br from-blue-600 to-blue-800",
    },
    {
      id: 7,
      name: "Blackjack",
      rating: 4.2,
      icon: "/placeholder.svg?height=120&width=120&text=BLACKJACK",
      backgroundColor: "bg-gradient-to-br from-gray-700 to-gray-900",
    },
    {
      id: 8,
      name: "Baccarat",
      rating: 4.1,
      icon: "/placeholder.svg?height=120&width=120&text=BACCARAT",
      backgroundColor: "bg-gradient-to-br from-yellow-500 to-orange-600",
    },
    {
      id: 9,
      name: "Dragon Tiger",
      rating: 4.4,
      icon: "/placeholder.svg?height=120&width=120&text=DRAGON+TIGER",
      backgroundColor: "bg-gradient-to-br from-red-500 to-pink-600",
    },
    {
      id: 10,
      name: "Andar Bahar",
      rating: 4.6,
      icon: "/placeholder.svg?height=120&width=120&text=ANDAR+BAHAR",
      backgroundColor: "bg-gradient-to-br from-indigo-600 to-purple-700",
    },
  ];

  return (
    <div className="px-4 py-6 border-t border-gray-100">
      {/* Similar apps section */}
      <div>
        <h2 className="text-xl font-medium text-gray-900 mb-4">Similar apps</h2>

        {/* Apps grid */}
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-4 pb-4" style={{ width: "max-content" }}>
            {similarApps.map((app, index) => (
              <div
                key={app.id}
                className="flex-shrink-0"
                style={{ width: "100px" }}
              >
                {/* App icon */}
                <div
                  className="rounded-2xl overflow-hidden mb-3 relative"
                  style={{ width: "100px", height: "133px" }}
                >
                  {index === 0 && <AviatorIcon />}
                  {index === 1 && <TeenpattiIcon />}
                  {index === 2 && <SevenUpDownIcon />}
                  {index === 3 && <SlotGamesIcon />}
                  {index === 4 && <RummyIcon />}
                  {index === 5 && <PokerIcon />}
                  {index === 6 && <BlackjackIcon />}
                  {index === 7 && <BaccaratIcon />}
                  {index === 8 && <DragonTigerIcon />}
                  {index === 9 && <AndarBaharIcon />}
                </div>

                {/* App name */}
                <h3 className="text-sm font-medium text-gray-900 mb-1 truncate">
                  {app.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1">
                  <span className="text-sm font-medium text-gray-900">
                    {app.rating}
                  </span>
                  <Star className="h-3 w-3 fill-gray-400 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Individual app icon components
const AviatorIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-red-600 to-red-900 flex flex-col items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/20" />
    <div className="relative z-10">
      <div className="text-lg font-bold mb-1">AVIATOR</div>
      <div className="text-xs opacity-80">SPRIBE</div>
    </div>
    {/* Plane silhouette */}
    <div className="absolute top-2 right-2 w-8 h-8 opacity-30">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
      </svg>
    </div>
  </div>
);

const TeenpattiIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-red-400 to-orange-500 flex items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative z-10 text-center">
      <div className="text-sm font-bold mb-1">TEENPATTI</div>
      <div className="text-xs">T20</div>
    </div>
    {/* Playing cards */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-8 h-12 bg-white rounded-sm mr-1 flex items-center justify-center text-black text-xs font-bold transform -rotate-12">
        K♠
      </div>
      <div className="w-8 h-12 bg-white rounded-sm flex items-center justify-center text-black text-xs font-bold transform rotate-12">
        10♦
      </div>
    </div>
  </div>
);

const SevenUpDownIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative z-10 text-center">
      <div className="text-lg font-bold">7UP</div>
      <div className="text-sm font-bold">DOWN</div>
    </div>
    {/* Playing card */}
    <div className="absolute top-2 right-2 w-6 h-8 bg-white rounded-sm flex items-center justify-center text-black text-xs font-bold transform rotate-12">
      K♠
    </div>
    {/* Poker chips */}
    <div className="absolute bottom-2 left-2">
      <div className="w-4 h-4 bg-yellow-400 rounded-full border-2 border-white" />
    </div>
  </div>
);

const SlotGamesIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative z-10 text-center">
      <div className="text-sm font-bold">SLOT</div>
      <div className="text-xs">GAMES</div>
    </div>
    {/* Slot machine symbols */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex gap-1">
        <div className="w-3 h-3 bg-yellow-400 rounded-full" />
        <div className="w-3 h-3 bg-pink-400 rounded-full" />
        <div className="w-3 h-3 bg-green-400 rounded-full" />
      </div>
    </div>
  </div>
);

const RummyIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative z-10 text-center">
      <div className="text-sm font-bold">RUMMY</div>
      <div className="text-xs">CARDS</div>
    </div>
    {/* Playing cards */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-6 h-8 bg-white rounded-sm mr-1 flex items-center justify-center text-black text-xs font-bold transform -rotate-6">
        A♣
      </div>
      <div className="w-6 h-8 bg-white rounded-sm flex items-center justify-center text-black text-xs font-bold transform rotate-6">
        K♥
      </div>
    </div>
  </div>
);

const PokerIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative z-10 text-center">
      <div className="text-sm font-bold">POKER</div>
      <div className="text-xs">TEXAS</div>
    </div>
    {/* Poker chips */}
    <div className="absolute top-2 right-2">
      <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white" />
    </div>
    <div className="absolute bottom-2 left-2">
      <div className="w-4 h-4 bg-blue-400 rounded-full border-2 border-white" />
    </div>
  </div>
);

const BlackjackIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative z-10 text-center">
      <div className="text-sm font-bold">BLACK</div>
      <div className="text-sm font-bold">JACK</div>
    </div>
    {/* Cards showing 21 */}
    <div className="absolute top-2 right-2 w-5 h-7 bg-white rounded-sm flex items-center justify-center text-black text-xs font-bold">
      A
    </div>
    <div className="absolute bottom-2 left-2 w-5 h-7 bg-white rounded-sm flex items-center justify-center text-black text-xs font-bold">
      K
    </div>
  </div>
);

const BaccaratIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative z-10 text-center">
      <div className="text-sm font-bold">BACCARAT</div>
      <div className="text-xs">LIVE</div>
    </div>
    {/* Banker/Player cards */}
    <div className="absolute top-2 left-2 text-xs font-bold">B</div>
    <div className="absolute bottom-2 right-2 text-xs font-bold">P</div>
  </div>
);

const DragonTigerIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative z-10 text-center">
      <div className="text-xs font-bold">DRAGON</div>
      <div className="text-xs font-bold">TIGER</div>
    </div>
    {/* Dragon and Tiger symbols */}
    <div className="absolute top-1 left-2 text-lg">🐉</div>
    <div className="absolute bottom-1 right-2 text-lg">🐅</div>
  </div>
);

const AndarBaharIcon = () => (
  <div className="w-full h-full bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="relative z-10 text-center">
      <div className="text-xs font-bold">ANDAR</div>
      <div className="text-xs font-bold">BAHAR</div>
    </div>
    {/* Playing card in center */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-6 h-8 bg-white rounded-sm flex items-center justify-center text-black text-xs font-bold">
        J♦
      </div>
    </div>
  </div>
);
