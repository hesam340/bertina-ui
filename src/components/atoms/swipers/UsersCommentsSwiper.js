"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import { Icons } from "@/core/utils/icons";
import { userCommentsOptions } from "@/core/constants/userCommentsOptions";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function UsersCommentsSwiper() {
  return (
    <>
      <div className="w-full flex items-center justify-between gap-5">
        <div className="swiper-prev hidden md:flex items-center justify-center w-[45px] h-[45px] bg-[#505FAA21] rounded-full cursor-pointer">
          <Icons
            name="arrowDown"
            className="-rotate-90 size-6 text-[#8B95C6]"
          />
        </div>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation={{
            nextEl: ".swiper-next",
            prevEl: ".swiper-prev",
          }}
          pagination={{
            el: ".swiper-pagination",
            clickable: true,
          }}
          autoplay={{
            delay: 10000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="flex-1"
        >
          {userCommentsOptions.map((i) => (
            <SwiperSlide
              key={i.id}
              className="flex items-center justify-center"
            >
              <div className="relative bg-white mx-0 md:mx-14 border-2 border-[#505FAA2E] shadow-[0_69px_37px_-57px_rgba(108,89,214,0.06)] rounded-[16px] p-7 sm:p-14 flex gap-3 flex-col justify-center items-start">
                <div className="w-[104%] self-center justify-self-center absolute h-[85%] bg-[#F3F3F8] -z-[10] rounded-[10px]"></div>
                <div className="flex gap-3 items-center justify-center">
                  <Image
                    src={i.href}
                    alt={i.alt}
                    width={150}
                    height={150}
                    priority={false}
                    className="size-[55px] rounded-full"
                  />
                  <div className="flex flex-col gap-2">
                    <span className="text-primary font-semibold text-[18px]">
                      {i.title}
                    </span>
                    <span className="text-primary opacity-55 text-[16px]">
                      {i.subTitle}
                    </span>
                  </div>
                </div>
                <p className="text-[#878787] leading-8 md:leading-10 text-[14px] lg:text-[16px] font-medium text-justify line-clamp-6 md:!line-clamp-none">
                  {i.content}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-next hidden md:flex items-center justify-center w-[45px] h-[45px] bg-[#505FAA21] rounded-full cursor-pointer">
          <Icons name="arrowDown" className="rotate-90 size-6 text-[#8B95C6]" />
        </div>
      </div>
      <div className="swiper-pagination mx-auto flex justify-center gap-y-2"></div>
    </>
  );
}

export default UsersCommentsSwiper;
