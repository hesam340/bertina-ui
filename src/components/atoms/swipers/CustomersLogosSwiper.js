"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

function CustomersLogosSwiperOdd({ type, data }) {
  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      slidesPerView={type === "odd" ? 2 : 3}
      spaceBetween={20}
      loop={true}
      freeMode={true}
      autoplay={{
        delay: 2000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
        waitForTransition: false,
        reverseDirection: type === "odd",
      }}
      navigation={{ nextEl: ".swiper-next", prevEl: ".swiper-prev" }}
      breakpoints={{
        425: {
          slidesPerView: type === "odd" ? 4 : 5,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: type === "odd" ? 8 : 9,
          spaceBetween: 20,
        },
      }}
      className={`relative ${type === "odd" ? "w-[90%]" : "w-full"} h-full`}
    >
      {data.map((i) => (
        <SwiperSlide key={i.id}>
          <div className="flex items-center justify-center py-2 px-3 bg-[#EBEBEB] rounded-[10px]">
            <Image
              src={i.href}
              alt="customerLogo"
              width={70}
              height={70}
              priority={false}
              className="!w-[70px]"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default CustomersLogosSwiperOdd;
