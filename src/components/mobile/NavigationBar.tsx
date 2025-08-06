"use client";

import { Icon } from "@iconify/react";
import { useState } from "react";

interface NavItem {
  id: string;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  {
    id: "games",
    label: "Games",
    icon: "mdi:gamepad-variant",
  },
  {
    id: "apps",
    label: "Apps",
    icon: "mdi:view-grid",
  },
  {
    id: "movies",
    label: "Movies",
    icon: "mdi:movie-open",
  },
  {
    id: "books",
    label: "Books",
    icon: "mdi:book-open-page-variant",
  },
  {
    id: "kids",
    label: "Kids",
    icon: "simple-icons:youtubekids",
  },
];

export default function NavigationBar() {
  const [activeItem, setActiveItem] = useState("apps");

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-[#EEF9FF] border-t border-gray-200 shadow-lg">
      <nav className="flex items-center justify-around px-4 py-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveItem(item.id)}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              activeItem === item.id
                ? "text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <Icon icon={item.icon} className="w-6 h-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
