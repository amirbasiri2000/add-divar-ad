import { ellipsis } from "../assets/icons";

const TourCard = ({ tour }: any) => {
  return (
    <div
      key={tour.id}
      className="rounded-[18px] bg-white lg:bg-[#F4F7F9] p-5 md:p-6"
    >
      <div className="mb-4 flex items-start justify-between border-b border-[#EEEEF0] pb-4">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-[#767681]">
            شناسه :
          </span>
          <span className="text-lg font-bold text-[#434349]">{tour.date}</span>
        </div>
        <button>
          <img
            src={ellipsis || "/placeholder.svg"}
            alt="More"
            width={20}
            height={20}
          />
        </button>
      </div>
      <h3 className="text-base font-bold text-[#434349] md:max-w-md">
        {tour.title}
      </h3>
      <div className="flex items-end mt-2.5 md:w-max mr-auto justify-between gap-4 lg:gap-12 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2 md:w-auto md:flex-col mt-auto">
          <button className="flex-1 cursor-pointer rounded-xl bg-secondary px-6 py-3 text-sm font-medium text-white md:flex-none md:whitespace-nowrap">
            منتشر کردن
          </button>
          <button className="flex-1 cursor-pointer rounded-xl bg-primary px-6 py-3 text-sm font-medium text-white md:flex-none md:whitespace-nowrap">
            ویرایش
          </button>
        </div>

        <div className="relative size-[162px] lg:size-[134px] flex overflow-hidden rounded-2xl md:h-40 md:w-40">
          <img
            src={tour.image || "/placeholder.svg"}
            alt={tour.title}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default TourCard;
