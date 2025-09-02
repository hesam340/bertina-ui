import Image from "next/image";

import ServicesCard from "@/components/atoms/cards/ServicesCard";
import { servicesListOptions } from "@/core/constants/servicesListOptions";

function ServicesList() {
  return (
    <section id="bertina-services" className="relative mt-28 pb-10">
      <div className="container flex flex-col gap-2 justify-center items-center mx-auto screenHandler">
        <div className="relative w-full justify-center flex mx-auto items-stretch">
          <div className="hidden mask-radial-grad lg:block absolute w-full h-[400px] bottom-px inset-x-0  via-[#9CA5CF]"></div>
          <div className="hidden lg:block relative -left-px">
            <Image
              src="/svg/curve-mask-left.svg"
              alt="curve-mask-left"
              width={100}
              height={100}
              priority={false}
              className="-scale-x-100"
            />
            <div className="absolute bg-gradient-to-r to-transparent from-[#E1E3F0] w-80 h-[3px] bottom-0 left-full"></div>
          </div>
          <div className="lg:px-16 bg-[#fafafa] lg:border-t-[3.8px] border-[#9CA5CF]">
            <div className="lg:relative lg:top-10 flex flex-col justify-center items-center gap-4 px-1">
              <h2 className="text-[25px] md:text-[26px] font-semibold text-[#444d89] font-yekan">
                لیست‌خدمات‌برتینا
              </h2>
            </div>
          </div>
          <div className="hidden lg:block relative -right-px">
            <Image
              src="/svg/curve-mask-left.svg"
              alt="curve-mask-left"
              width={100}
              height={100}
              priority={false}
            />
            <div className="absolute bg-gradient-to-r from-transparent to-[#E1E3F0] w-80 h-[3px] bottom-0 right-full"></div>
          </div>
        </div>
        <span className="text-[#747474]/80 text-base text-center mt-10">
          انواع خدمات مرتبط با راه‌اندازی کسب‌وکار اینترنتی و پیش‌نیازهای طراحی
          سایت
        </span>
        <div className="w-full flex flex-col lg:flex-row flex-wrap justify-center items-center gap-5 mt-4 lg:mt-10">
          {servicesListOptions.slice(0, 3).map((i) => (
            <ServicesCard key={i.id} data={i} />
          ))}
          <div className="grow basis-full"></div>
          {servicesListOptions.slice(3).map((i) => (
            <ServicesCard key={i.id} data={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesList;
