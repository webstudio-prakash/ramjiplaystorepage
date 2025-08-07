import { APP_DATA } from "../../constants/mobileApp";

export const AboutSection = () => {
  return (
    <div className="mobile-padding-sm">
      <div className="flex items-center justify-between mb-3">
        <h2 className="mobile-heading-sm text-gray-900">About this app</h2>
        <div className="p-1 bg-[#E7ECEF] rounded-full">
          <img
            src="/tabler_arrow-up.svg"
            alt="Arrow"
            className="mobile-icon-sm"
          />
        </div>
      </div>
      <p className="text-gray-700 text-justify mobile-text-base leading-relaxed">
        {APP_DATA.description}
      </p>
    </div>
  );
};
