import Image from "next/image";

import { featuresOptions } from "@/core/constants/featuresOptions";

function Features() {
  return (
    <section className="relative flex py-14 flex-col">
      <div className="absolute inset-x-0 top-0 bg-primary h-[88%] lg:h-[70%] -z-10"></div>
      <div className="container h-full flex flex-col gap-12 mx-auto screenHandler">
        <div className="flex flex-col justify-center items-center gap-6">
          <h2 className="text-[20px] md:text-[26px] font-semibold text-white text-center font-yekan">
            امنیت، پشتیبانی و سرعت فوق‌العاده
          </h2>
          <span className="text-white opacity-65 font-normal text-[15px] text-center">
            رضایت کاربران در برتینا اهمیت زیادی دارد و برتینا در راستای جلب
            مشتری همواره در تلاش است که ارائه خدمات را بهبود بخشد.
          </span>
        </div>
        <div className="w-full flex items-center justify-center gap-3 flex-wrap">
          {featuresOptions.map((i) => (
            <div
              key={i.id}
              className="flex-1 min-w-[200px] max-w-[300px] bg-white border border-[#ECECEC] rounded-[20px] p-6 flex flex-col gap-1 shadow-[0_46px_104px_-35px_rgba(108,89,214,0.26)]"
            >
              <div className="flex flex-col gap-5 items-center">
                <div className="flex items-center justify-center bg-[#EBEDF5] rounded-[10px] w-[55px] h-[55px]">
                  <Image
                    src={i.href}
                    alt={i.alt}
                    priority={false}
                    width={100}
                    height={100}
                  />
                </div>
                <h3 className="text-[16px] font-semibold">{i.title}</h3>
              </div>
              <p className="text-[14px] text-center font-normal opacity-60 line-clamp-2">
                {i.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
