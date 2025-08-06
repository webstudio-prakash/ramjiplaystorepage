import { Icon } from "@iconify/react";
import { Button } from "../ui/Button";
import { GooglePlayIcon } from "../icons/GooglePlayIcon";

export const GooglePlayHeader = () => {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
      <div className="flex items-center">
        <GooglePlayIcon />
        <span className="text-2xl font-medium text-[#5F6368]">Google Play</span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Icon icon="iconamoon:search" className="h-6 w-6 text-gray-600" />
        </Button>
        <Button variant="ghost" size="icon">
          <Icon
            icon="material-symbols:info-outline"
            className="h-6 w-6 text-gray-600"
          />
        </Button>
        <Button variant="ghost" size="icon">
          <Icon
            icon="material-symbols:more-horiz"
            className="h-6 w-6 text-gray-600"
          />
        </Button>
      </div>
    </div>
  );
};
