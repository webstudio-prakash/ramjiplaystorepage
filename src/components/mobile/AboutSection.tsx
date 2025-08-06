import { APP_DATA } from "../../constants/mobileApp";

export const AboutSection = () => {
  return (
    <div className="px-6 py-4 ">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-medium text-gray-900">About this app</h2>
        <div className="p-1 bg-[#E7ECEF] rounded-full">
          <img src="/tabler_arrow-up.svg" alt="Arrow" className="h-5 w-5" />
        </div>
      </div>
      <p className="text-gray-700 text-justify mr-4 text-md leading-relaxed">
        {APP_DATA.description}
      </p>
    </div>
  );
};
