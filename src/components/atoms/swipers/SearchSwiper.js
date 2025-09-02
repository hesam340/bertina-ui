"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import { searchOptions } from "@/core/constants/searchOptions";

import "swiper/css";
import { Navigation } from "swiper/modules";

function SearchSwiper() {
  const [domLoaded, setDomLoaded] = useState(false);

  useEffect(() => {
    setDomLoaded(true);
  }, []);

  if (!domLoaded) {
    return null;
  }
  return (
    <Swiper
      modules={[Navigation]}
      navigation={{
        nextEl: ".swiper-next",
        prevEl: ".swiper-prev",
      }}
      slidesPerView={2.6}
      centeredSlides={true}
      spaceBetween={20}
      initialSlide={Math.floor(searchOptions.length / 2)}
      breakpoints={{
        720: {
          slidesPerView: 3.5,
          spaceBetween: 20,
        },
        1180: {
          slidesPerView: 3.9,
          spaceBetween: 20,
        },
        1350: {
          slidesPerView: 4.2,
          spaceBetween: 20,
        },
      }}
    >
      {searchOptions.map((i) => (
        <SwiperSlide key={i.id} className="w-fit">
          <span className="bg-white w-full inline-flex items-center justify-center gap-2 py-2 px-6 border-2 border-[#C5CAE3] rounded-[8px] transition-all duration-300 group hover:bg-primary hover:border-primary">
            <span className="text-[16px] font-light transition-all duration-300 group-hover:text-[#FFE605]">
              {i.exPrice && (
                <span className="line-through decoration-2 decoration-red-500 inline-block ml-2">
                  {i.exPrice}
                </span>
              )}
              {i.price}
            </span>
            <span
              dir="ltr"
              className="text-primary text-[16px] font-light transition-all duration-300 group-hover:text-white"
            >
              {i.title}
            </span>
          </span>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default SearchSwiper;
