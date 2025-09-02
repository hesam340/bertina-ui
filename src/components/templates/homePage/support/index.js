import Image from "next/image";

import { supportOptions } from "@/core/constants/supportOptions";

function Support() {
  return (
    <section className="relative py-14 flex flex-col justify-center items-center bg-[#F8F9F9] overflow-hidden">
      <div className="container h-full mx-auto screenHandler">
        <div className="flex flex-col items-center lg:flex-row gap-x-20 gap-y-10 h-full">
          <div className="flex flex-col gap-5 basis-[50%] items-center lg:items-start">
            <span className="max-lg:text-center text-[#354281] font-semibold text-[24px] md:text-[32px] font-yekan">
              پشتیبانی <span className="text-[#19a886]">۲۴/۷</span> برای
              <br className="max-lg:hidden" />
              موفقیت شما
            </span>
            <p className="text-justify font-light text-black opacity-60 leading-loose text-[16px] md:text-[20px]">
              پشتیبانی بخش فنی به‌صورت ۲۴ ساعته در ۷ روز هفته از طریق تیکت، چت و
              تماس تلفنی پاسخگوی شما است.
            </p>
            <ul className="flex flex-col items-start gap-4 *:flex *:items-center *:justify-center *:gap-2">
              <li>
                <span className="text-[18px] text-[#19a886] font-bold">✓</span>
                <p className="text-[18px] font-light text-[#747474] leading-9">
                  در هر زمان، از طریق چت آنلاین{" "}
                  <span className="font-semibold">
                    با کارشناسان ما در ارتباط باشید.
                  </span>
                </p>
              </li>
              <li>
                <span className="text-[18px] text-[#19a886] font-bold">✓</span>
                <p className="text-[18px] font-light text-[#747474] leading-9">
                  ما مشکلات شما را در
                  <span className="font-semibold">کمتر از چند دقیقه‌ </span>
                  حل می‌کنیم.
                </p>
              </li>
              <li>
                <span className="text-[18px] text-[#19a886] font-bold">✓</span>
                <p className="text-[18px] font-light text-[#747474] leading-9">
                  از مسائل کوچک تا چالش‌های بزرگ، ما همراه شما هستیم.
                </p>
              </li>
            </ul>
          </div>
          <div className="lg:basis-[50%] relative flex justify-center items-center">
            <Image
              src="/images/support-chat.webp"
              alt="support-banner"
              width={400}
              height={400}
              priority={false}
              className="w-full sm:w-[450px]"
            />
          </div>
        </div>
        <div className="w-fit lg:w-full mx-auto flex flex-wrap flex-col lg:flex-row items-start lg:items-center justify-center gap-x-5 gap-y-10 mt-14">
          {supportOptions.map((i) => (
            <div
              key={i.id}
              className="flex-1 sm:min-w-[340px] flex items-center lg:justify-center gap-5"
            >
              <Image
                src={i.href}
                alt={i.alt}
                priority={false}
                width={100}
                height={100}
                className={`${i.id === 1 ? "w-[55px]" : "w-[45px]"}`}
              />
              <div className="flex flex-col gap-2">
                <span className="text-[16px] font-semibold text-[#354281]">
                  {i.title}
                </span>
                <span className="text-[14px] font-medium text-black opacity-60">
                  {i.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Support;
