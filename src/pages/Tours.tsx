"use client";

import { useState } from "react";
import { plus } from "../assets/icons";
import { img1, img2 } from "../assets/images";
import SearchBar from "../components/SearchBar";
import TourCard from "../components/TourCard";

const tours = [
  {
    id: 1,
    date: "1648۲۳۰۶",
    title: "خانه ۲۰۰ متری الهیه واقع در لواسون ترین نقطه",
    image: img1,
  },
  {
    id: 2,
    date: "1648۲۳۰۶",
    title: "خانه ۲۰۰ متری الهیه واقع در لواسون ترین نقطه",
    image: img2,
  },
  {
    id: 3,
    date: "1648۲۳۰۶",
    title: "خانه ۲۰۰ متری الهیه واقع در لواسون ترین نقطه",
    image: img1,
  },
  {
    id: 4,
    date: "1648۲۳۰۶",
    title: "خانه ۲۰۰ متری الهیه واقع در لواسون ترین نقطه",
    image: img2,
  },
];

export default function ToursPage() {
  const [currentPage, setCurrentPage] = useState(2);

  const [searchValue, setSearchValue] = useState("");

  return (
    <main className="mx-auto pt-5 pb-24 lg:pb-4 lg:mb-10 w-full lg:bg-white lg:px-4">
      {/* Search Bar */}
      <div className="mb-5 px-5 md:px-0">
        <SearchBar
          value={searchValue}
          onChange={(val) => setSearchValue(val)}
        />
      </div>

      {/* Tours List */}
      <div className="space-y-4 px-5 md:px-0">
        {tours.map((tour) => (
          <TourCard key={tour.id} tour={tour} />
        ))}
      </div>

      {/* Add Tour Button */}
      <button className="hidden cursor-pointer mt-6 md:flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-base font-medium text-white">
        <img
          src={plus || "/placeholder.svg"}
          alt="Plus"
          width={20}
          height={20}
        />
        <span>افزودن تور</span>
      </button>

      {/* Pagination */}
      <div className="mt-20 w-max py-3 px-4 mx-auto rounded-[18px] flex items-center justify-center gap-2 lg:bg-[#F4F7F9]">
        <button className="flex cursor-pointer h-10 w-10 items-center justify-center text-[#AFAFB4] hover:bg-gray-50">
          <span> {`<`}</span>
        </button>
        <button
          onClick={() => setCurrentPage(1)}
          className="flex cursor-pointer h-10 w-10 items-center justify-center text-[#93949D] hover:bg-gray-50"
        >
          1
        </button>
        <button className="flex cursor-pointer h-10 w-10 items-center justify-center rounded-lg bg-[#10A5E7] text-white">
          {currentPage}
        </button>
        <button className="flex cursor-pointer h-10 w-10 items-center justify-center text-[#93949D] hover:bg-gray-50">
          3
        </button>
        <span className="px-2 text-[#AFAFB4]">...</span>
        <button className="flex cursor-pointer h-10 w-10 items-center justify-center text-[#93949D] hover:bg-gray-50">
          12
        </button>
        <button className="flex cursor-pointer h-10 w-10 items-center justify-center text-[#AFAFB4] hover:bg-gray-50">
          <span> {`>`}</span>
        </button>
      </div>

      <button className="mt-6 cursor-pointer fixed bottom-0 z-100 flex w-full md:hidden items-center justify-center gap-2 rounded-t-[18px] bg-primary py-4 text-base font-medium text-white">
        <img
          src={plus || "/placeholder.svg"}
          alt="Plus"
          width={20}
          height={20}
        />
        <span>افزودن تور</span>
      </button>
    </main>
  );
}
