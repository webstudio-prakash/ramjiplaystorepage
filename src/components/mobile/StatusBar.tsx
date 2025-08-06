import { Icon } from "@iconify/react";
import { STATUS_BAR_TIME } from "../../constants/mobileApp";

export const StatusBar = () => {
  return (
    <div className="flex items-center justify-between px-8 pt-4 pb-2 relative z-40">
      <div className="text-xl  font-medium">{STATUS_BAR_TIME}</div>
      <div className="flex items-center gap-2">
        <Icon icon="material-symbols:signal-cellular-alt" className="h-5 w-5" />
        <Icon icon="material-symbols:wifi" className="h-5 w-5" />
        <Icon icon="tabler:battery-filled" className="h-5 w-6" />
      </div>
    </div>
  );
};
