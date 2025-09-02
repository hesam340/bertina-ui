"use client";

import Link from "next/link";
import Image from "next/image";
import { Icons } from "@/core/utils/icons";

function AllHostingServices() {
  return (
    <section className="relative flex py-12 lg:py-8 flex-col bg-primary">
      <div className="container h-full flex gap-x-20 gap-y-14 items-center justify-center flex-col lg:flex-row mx-auto screenHandler">
        <Image
          src="/images/all-hosting-services.webp"
          alt="all-hosting-services-image"
          width={500}
          height={500}
          priority={false}
          className="w-full sm:w-[80%] lg:w-[50%]"
        />
        <div className="basis-1/2 flex flex-col gap-3">
          <h2 className="text-[20px] md:text-[26px] font-semibold text-white font-yekan">
            تمامی خدمات برتینا به صورت یکپارچه
          </h2>
          <p className="text-white text-[16px] sm:leading-9 text-justify">
            با برتینا، تمام نیازهای کسب‌وکار شما به صورت منسجم و یکپارچه فراهم
            است. از ثبت دامنه تا تبلیغات در گوگل، همه چیز را از ما بخواهید.
          </p>
          <ul className="flex flex-col items-start gap-4 *:flex *:items-center *:justify-center *:gap-2">
            <li>
              <span className="text-[18px] text-[#F9B046] font-bold">✓</span>
              <p className="text-[16px] text-[#ffffffb3]">
                <span className="text-white font-semibold ml-1">
                  ثبت دامنه:
                </span>
                دامنه خود را به سادگی در برتینا ثبت کنید.
              </p>
            </li>
            <li>
              <span className="text-[18px] text-[#F9B046] font-bold">✓</span>
              <p className="text-[16px] text-[#ffffffb3]">
                <span className="text-white font-semibold ml-1">
                  هاست و سرور:
                </span>
                هاست یا سرور مورد نظر خود را با بهترین کیفیت انتخاب کنید.
              </p>
            </li>
            <li>
              <span className="text-[18px] text-[#F9B046] font-bold">✓</span>
              <p className="text-[16px] text-[#ffffffb3]">
                <span className="text-white font-semibold ml-1">
                  گواهی SSL:
                </span>
                امنیت وب‌سایت خود را با گواهی SSL از برتینا تضمین کنید.
              </p>
            </li>
            <li>
              <span className="text-[18px] text-[#F9B046] font-bold">✓</span>
              <p className="text-[16px] text-[#ffffffb3]">
                <span className="text-white font-semibold ml-1">
                  ایمیل سازمانی:
                </span>
                نیازهای ایمیل سازمانی خود را به برتینا بسپارید.
              </p>
            </li>
            <li>
              <span className="text-[18px] text-[#F9B046] font-bold">✓</span>
              <p className="text-[16px] text-[#ffffffb3]">
                <span className="text-white font-semibold ml-1">
                  پشتیبانی ۲۴/۷:
                </span>
                کارشناسان ما ۲۴ ساعته در دسترس هستند.
              </p>
            </li>
            <li>
              <span className="text-[18px] text-[#F9B046] font-bold">✓</span>
              <p className="text-[16px] text-[#ffffffb3]">
                <span className="text-white font-semibold ml-1">
                  تبلیغات گوگل:
                </span>
                از خدمات تبلیغات گوگل توسط برتینا بهره‌مند شوید.
              </p>
            </li>
          </ul>
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("bertina-services")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-4 cursor-pointer w-fit rounded-[10px] flex items-center justify-center font-medium text-[18px] py-4 lg:py-5 px-6 lg:px-8 bg-[#FFBB00]"
          >
            مشاهده خدمات
            <Icons name="arrowLeft" className="mr-2 text-black size-[18px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AllHostingServices;
