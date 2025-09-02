"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import { servicesOptions } from "@/core/constants/servicesOptions";

function ServicesSwiper() {
  const [domLoaded, setDomLoaded] = useState(false);

  useEffect(() => {
    setDomLoaded(true);
  }, []);

  if (!domLoaded) {
    return null;
  }
  return (
    <Swiper
      spaceBetween={15}
      breakpoints={{
        0: { slidesPerView: 1 },
        400: { slidesPerView: 1.25 },
        768: { slidesPerView: 1.5 },
        1024: { slidesPerView: 2 },
      }}
    >
      <div className="max-lg:first:pr-6 max-lg:last:pl-6">
        {servicesOptions.map((i) => (
          <SwiperSlide key={i.id}>
            <div className="bg-white p-6 flex max-lg:flex-col lg:items-center lg:gap-8 rounded-[20px] border-2 border-[#C5CAE3]/60">
              <div className="lg:w-1/3 shrink-0 flex gap-4 justify-start items-center">
                <Image
                  src={i.href}
                  width={400}
                  height={400}
                  alt={i.alt}
                  priority={false}
                  className="max-lg:w-[100px] w-full object-cover"
                />
                <div className="lg:hidden font-semibold text-[18px]">
                  {i.title}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="hidden lg:block font-semibold text-base lg:text-[22px]">
                  {i.title}
                </div>
                <p className="mt-2 text-sm lg:text-base text-[#212121]/85 line-clamp-2 !leading-8 text-justify">
                  {i.desc}
                </p>
                <Link
                  href="#"
                  className="mt-2 w-fit text-sm lg:text-base bg-[#F0F1F8] text-primary font-medium transition-all duration-500 hover:text-white hover:bg-primary py-3 px-6 gap-2 rounded-[10px]"
                >
                  مشاهده پلن ها
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </div>
    </Swiper>
  );
}

export default ServicesSwiper;
