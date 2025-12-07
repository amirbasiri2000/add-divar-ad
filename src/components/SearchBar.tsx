import { useState } from "react";
import { search, close } from "../assets/icons";

const SearchBar = ({
  value,
  onChange,
  className = "bg-white lg:bg-[#F4F7F9]",
}: {
  value: string;
  onChange: (val: string) => void;
  className?: string;
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div
      className={`relative h-[60px] w-full rounded-[18px] transition-all duration-200
        ${isFocused ? "ring ring-[#10A5E7] bg-[#11A5E70D]" : className}`}
    >
      <img
        src={search || "/placeholder.svg"}
        alt="Search"
        width={20}
        height={20}
        className="absolute right-4 top-1/2 -translate-y-1/2"
      />
      {value && (
        <img
          src={close || "/placeholder.svg"}
          alt="Close"
          width={20}
          height={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer"
          onClick={() => onChange("")}
        />
      )}
      <input
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type="text"
        placeholder="جستجو از بین تورها..."
        className="w-full  py-4 pl-4 pr-12 text-sm text-[#434349] placeholder:text-[#AFAFB4] focus:outline-none"
      />
    </div>
  );
};

export default SearchBar;
