"use client";

import { Icon } from "@iconify/react";

export default function RatingsSection() {
  // Sample data for rating distribution
  const ratingData = [
    { stars: 5, count: 12500, percentage: 83 },
    { stars: 4, count: 1800, percentage: 12 },
    { stars: 3, count: 300, percentage: 2 },
    { stars: 2, count: 0, percentage: 0 },
    { stars: 1, count: 489, percentage: 3 },
  ];

  const totalReviews = 15089;
  const averageRating = 4.9;

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Icon
          key={i}
          icon="material-symbols:star"
          className={`h-4 w-4 ${
            i <= Math.floor(rating)
              ? "text-[#1A73E8]"
              : i === Math.ceil(rating) && rating % 1 !== 0
              ? "text-[#1A73E8]"
              : "text-gray-300"
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <div className="px-7 py-6 border-t border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-medium text-gray-900">
          Ratings and reviews
        </h2>
        <div className="p-1 bg-[#E7ECEF] rounded-full">
          <img src="/tabler_arrow-up.svg" alt="Arrow" className="h-5 w-5" />
        </div>
      </div>

      {/* Subtitle */}
      <p className="text-[#5F6368] text-sm mb-6">
        Ratings and reviews are verified
      </p>

      {/* Rating Overview */}
      <div className="flex items-start gap-8">
        {/* Left side - Overall rating */}
        <div className="flex flex-col items-center">
          <div className="text-6xl font-medium text-gray-900 mb-2">
            {averageRating}
          </div>
          <div className="flex items-center mb-2">
            {renderStars(averageRating)}
          </div>
          <p className="text-gray-600 text-sm">
            {totalReviews.toLocaleString()}
          </p>
        </div>

        {/* Right side - Rating distribution */}
        <div className="flex-1 space-y-2">
          {ratingData.map((item) => (
            <div key={item.stars} className="flex items-center gap-3">
              <span className="text-sm text-gray-700 w-2">{item.stars}</span>
              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    item.percentage > 0 ? "bg-[#1A73E8]" : "bg-gray-200"
                  }`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
