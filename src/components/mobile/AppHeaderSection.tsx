import { Download, Star } from "lucide-react";
import { Button } from "../ui/Button";
import { AppIcon } from "../icons/AppIcon";
import { APP_DATA } from "../../constants/mobileApp";

export const AppHeaderSection = () => {
  return (
    <div className="px-4 py-4">
      <div className="flex items-start gap-8">
        <AppIcon />
        <div className="flex-1">
          <h1 className="text-2xl font-medium text-gray-900 ">
            {APP_DATA.name}
          </h1>
          <p className="text-[#3B974A] text-md font-medium ">
            {APP_DATA.developer}
          </p>
          <p className=" text-[#9AA0A6] text-sm">In-app purchase</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="flex items-center justify-between mt-6 mx-8 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <span className="text-lg font-medium mr-1">{APP_DATA.rating}</span>
            <Star className="h-4 w-4 fill-[#6666F1] text-[#6666F1]" />
          </div>
          <p className="text-xs text-gray-500">{APP_DATA.reviews}</p>
        </div>

        {/* Vertical Divider */}
        <div className="h-12 w-px bg-gray-300"></div>

        <div className="text-center">
          <p className="text-sm font-medium">{APP_DATA.downloads}</p>
          <p className="text-xs text-gray-500">Downloads</p>
        </div>

        {/* Vertical Divider */}
        <div className="h-12 w-px bg-gray-300"></div>

        <div className="text-center">
          <Download className="h-5 w-5 text-gray-900 mx-auto mb-1" />
          <p className="text-xs text-gray-500">Size</p>
        </div>

        {/* Vertical Divider */}
        <div className="h-12 w-px bg-gray-300"></div>

        <div className="text-center">
          <p className="text-sm font-medium mb-1">{APP_DATA.ageRating}</p>
          <div className="flex items-center justify-center">
            <span className="text-xs text-gray-500 mr-1">
              {APP_DATA.ageRating}
            </span>
            <img src="/si_info-line.svg" alt="Info" className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Install Button */}
      <Button
        className="w-full h-12 bg-[#1A73E8] hover:bg-[#1565C0] text-white font-medium rounded-full"
        onClick={() =>
          window.open("https://ramjibookies.com/app-download", "_blank")
        }
      >
        Install
      </Button>
    </div>
  );
};
