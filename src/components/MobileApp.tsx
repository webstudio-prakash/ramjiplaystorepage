"use client";

// Components
import { Button } from "./ui";
import {
  GooglePlayHeader,
  AppHeaderSection,
  ScreenshotCarousel,
  AboutSection,
  DataSafetySection,
  Detai,
  RatingsSection,
  ReviewsSection,
  SimilarAppsSection,
  NavigationBar,
} from "./mobile";

// Constants
import { DEVICE_DIMENSIONS } from "../constants/mobileApp";

interface MobileAppProps {
  onBack?: () => void;
}

export default function MobileApp({ onBack }: MobileAppProps = {}) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Back to Main App Button */}
      {onBack && (
        <Button
          onClick={onBack}
          variant="outline"
          className="absolute top-4 left-4 z-50 bg-white shadow-lg"
        >
          ← Back to Main
        </Button>
      )}

      {/* Rectangular Frame */}
      <div className="relative">
        <div
          className="bg-white border border-gray-300 shadow-lg overflow-hidden relative"
          style={{
            width: `${DEVICE_DIMENSIONS.FRAME_WIDTH}px`,
            height: `${DEVICE_DIMENSIONS.FRAME_HEIGHT}px`,
          }}
        >
          {/* Status Bar */}
          {/* <StatusBar /> */}

          {/* App Content */}
          <div className="h-[calc(100%-120px)] bg-white overflow-y-auto scrollbar-hide">
            <GooglePlayHeader />
            <AppHeaderSection />
            <ScreenshotCarousel />
            <AboutSection />
            <DataSafetySection />
            <Detai />
            <RatingsSection />
            <ReviewsSection />
            <SimilarAppsSection />
          </div>

          {/* Bottom Navigation */}
          <NavigationBar />
        </div>
      </div>
    </div>
  );
}
