import Link from "next/link";
import Image from "next/image";

function ServicesCard({ data }) {
  return (
    <div className="basis-0 w-full relative flex flex-col justify-center items-center p-8 gap-2 border-2 border-[#E5E7F2] rounded-[20px] flex-1 shadow-[0_17px_65px_-30px_rgba(80,95,170,0.35)]">
      {data.id === 1 ? (
        <Image
          src="/images/suggestion-banner.webp"
          alt="suggestion-banner"
          width={100}
          height={100}
          priority={false}
          className="absolute w-[100px] -left-[28px] -top-[28px]"
        />
      ) : null}
      <div className="w-full flex flex-row md:flex-col gap-2 items-center">
        {data.icon}
        <div className="flex gap-2 flex-col">
          <span className="text-start md:text-center font-medium text-black/90 text-[18px] sm:text-[20px] md:mt-2">
            {data.title}
          </span>
          <span className="text-start font-light md:text-center text-[14px]">
            {data.desc}
          </span>
        </div>
      </div>
      <Link
        href="#"
        className="flex justify-center items-center mt-3 w-full rounded-[8px] bg-[#505FAA] bg-opacity-10 text-[#31408E] text-[16px] font-semibold px-8 py-3 transition-all duration-500 hover:bg-primary hover:text-white"
      >
        خرید‌سرور‌مجازی
      </Link>
    </div>
  );
}

export default ServicesCard;
