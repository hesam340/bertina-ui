"use client";

import Link from "next/link";
import Image from "next/image";

function BertinaDescription() {
  return (
    <section className="relative z-0 pt-8 lg:pt-14 lg:py-24 flex flex-col justify-end md:justify-center">
      <Image
        src="/images/bg-circle.webp"
        alt="bg-circle"
        loading="lazy"
        width={500}
        height={500}
        className="hidden md:flex absolute -top-24 right-0 w-[50%] max-w-[500px] -z-10"
      />
      <div className="container h-full leading-6 mx-auto screenHandler">
        <div className="flex flex-col justify-between items-center lg:flex-row gap-20 h-full">
          <div className="flex flex-col gap-5 basis-[50%] items-center lg:items-start">
            <h1 className="inline-block text-primary text-4xl md:text-5xl font-semibold">
              برتینا
            </h1>
            <span className="text-secondary/80 font-medium lg:font-normal lg:text-3xl">
              ارائه‌دهنده خدمات هاستینگ، دامنه و سرور
            </span>
            <p className="hidden lg:block text-justify text-dark/80 leading-loose text-[16px] md:text-[18px]">
              برتینا، ارائه‌دهنده انواع سرویس‌های هاستینگ، سرور مجازی و اختصاصی،
              تبلیغات در گوگل، ثبت انواع دامنه و دیگر خدمات تحت شبکه و اینترنت
              با بهترین امکانات و رضایت بالای مشتریان است. ما با کمک نیروی
              انسانی متخصص و با تجربه، پاسخگوی نیاز شما در هر مرحله هستیم.
            </p>
            <p className="block lg:hidden text-justify text-dark text-[16px] md:text-[18px]">
              شما هم دعوتید ...
            </p>
            <Link
              href="#"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("bertina-services")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hidden lg:block cursor-pointer py-3 sm:py-4 px-6 sm:px-8 bg-primary text-white w-fit rounded-lg max-lg:mt-5"
            >
              مشاهده خدمات
            </Link>
          </div>
          <div className="w-[80%] lg:w-auto relative hidden lg:flex items-center justify-center mix-blend-multiply">
            <Image
              src="/gifs/hero.gif"
              width={570}
              height={570}
              loading="lazy"
              alt="hero"
              className="w-full max-w-[570px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default BertinaDescription;
