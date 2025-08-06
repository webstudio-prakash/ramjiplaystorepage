"use client";

import { Icon } from "@iconify/react";
import { MoreVertical } from "lucide-react";

interface ReviewItemProps {
  userName: string;
  rating: number;
  date: string;
  reviewText: string;
  helpfulCount: number;
  onHelpfulClick: (helpful: boolean) => void;
}

export default function ReviewItem({
  userName,
  rating,
  date,
  reviewText,
  helpfulCount,
  onHelpfulClick,
}: ReviewItemProps) {
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Icon
          key={i}
          icon="material-symbols:star"
          className={`h-4 w-4 ${
            i <= rating ? "text-blue-500" : "text-gray-300"
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <div className="px-4 py-4 border-b border-gray-100 last:border-b-0">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* User Avatar */}
          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
            <img
              src="/avatar.png"
              alt={userName}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                target.nextElementSibling?.classList.remove("hidden");
              }}
            />
            <div className="hidden w-full h-full bg-blue-500  items-center justify-center text-white text-sm font-medium">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
          {/* User Info */}
          <div>
            <h3 className="font-medium  text-gray-900 text-sm">{userName}</h3>
          </div>
        </div>
        {/* More Options */}
        <button className="p-1 hover:bg-gray-100 rounded-full">
          <MoreVertical className="h-5 w-5 text-gray-800" />
        </button>
      </div>

      {/* Rating and Date - separate row */}
      <div className="flex items-center gap-2 mb-4 ml-13">
        <div className="flex items-center">{renderStars(rating)}</div>
        <span className="text-gray-500 text-xs">{date}</span>
      </div>

      {/* Review Text */}
      <p className="text-gray-500 text-sm leading-relaxed mb-4 ml-13">
        {reviewText}
      </p>
      <p className="text-gray-500 text-sm leading-relaxed mb-4 ml-13">
        {helpfulCount} people found this helpful
      </p>

      {/* Actions */}
      <div className="flex items-center justify-between ml-13">
        <span className="text-gray-600 text-sm">Was this review helpful?</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onHelpfulClick(true)}
            className="border border-gray-300 px-4 py-1 rounded-md text-sm text-gray-700 hover:bg-gray-50"
          >
            Yes
          </button>
          <button
            onClick={() => onHelpfulClick(false)}
            className="border border-gray-300 px-4 py-1 rounded-md text-sm text-gray-700 hover:bg-gray-50"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}
