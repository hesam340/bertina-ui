import Link from "next/link";
import Image from "next/image";

import { Icons } from "@/core/utils/icons";
import FooterColumn from "@/components/atoms/cards/FooterColumn";
import { footerIcons, footerOptions } from "@/core/constants/footerOptions";
import { customersLogosOptions } from "@/core/constants/customersLogosOptions";

function Footer() {
  return (
    <footer className="relative mt-auto bg-primary lg:pt-8 pb-8">
      <Image
        src="/images/hero-square-pattern.webp"
        alt="hero-square-pattern"
        width={500}
        height={500}
        priority={false}
        className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-[800px] mix-blend-multiply"
      />
      <div className="container relative lg:bg-white lg:mt-8 rounded-2xl mx-auto screenHandler">
        <div className="hidden -top-px lg:flex mx-auto justify-center relative">
          <Icons
            name="footerSvg"
            className="relative -left-px"
            fill="fill-white lg:fill-primary"
          />
          <div className="w-[110px] bg-primary"></div>
          <div className="absolute top-0 z-10">
            <Image
              src="/svg/slogan.svg"
              alt="slogan"
              width={234}
              height={60}
              priority={false}
            />
          </div>
          <Icons
            name="footerSvg"
            className="-scale-x-100 relative -right-px"
            fill="fill-white lg:fill-primary"
          />
        </div>
        <div className="flex flex-col pt-10">
          <div className="hidden lg:flex border-b-2 pb-7 border-solid border-white/10 lg:border-black/10 items-center justify-between gap-10 flex-wrap">
            <div className="flex items-center justify-center gap-10">
              <Image
                src="/images/footer-support-image.webp"
                alt="mask"
                width={100}
                height={100}
                priority={false}
              />
              <div className="flex flex-col gap-2">
                <span className="text-white lg:text-primary font-semibold text-[25px] font-yekan">
                  پشتیبانی
                  <span className="text-[#19A886]">۲۴/۷</span>
                  برای موفقیت شما
                </span>
                <span className="text-white lg:text-black text-[16px] font-semibold opacity-55">
                  برتینا، میزبانی خوب حق شماست
                </span>
              </div>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-3">
              <Link
                href="#"
                className="bg-white bg-opacity-10 lg:bg-primary lg:bg-opacity-10 rounded-[10px] py-2 px-4 flex gap-4 items-center justify-center"
              >
                <p className="text-white lg:text-primary text-[25px] font-semibold font-yekan">
                  ۴۹۱۳۵
                  <span className="text-[#212121]">- ۰۲۱</span>
                </p>
                <Icons name="phone" className="text-primary font-bold size-5" />
              </Link>
              <span className="text-white lg:text-black text-[16px] font-medium opacity-55">
                ارتباط با کارشناسان برتینا
              </span>
            </div>
          </div>
          <div className="max-lg:order-1 flex gap-4 justify-center lg:hidden">
            <Link href="#" className="flex flex-col gap-2">
              <span className="text-lg text-white font-medium">
                ارتباط با مشاورین ما:
              </span>
              <span className="font-yekan font-semibold text-white/60 text-[32px] leading-5">
                <span className="text-white">۰۲۱-</span>
                <span className="text-[#FFC700]">۴۹۱۳۵</span>
              </span>
            </Link>
          </div>
          <div className="max-lg:order-4 lg:border-b-2 py-5 border-solid lg:border-black/10">
            <span className="font-yekan mb-2 max-lg:text-center font-semibold text-base text-white lg:text-[#374680]">
              شرکت هاستینگ برتینا
            </span>
            <p className="text-justify text-white/60 lg:text-dark text-base leading-9">
              برتینا به عنوان یک شرکت بزرگ سهامی در زمینه ارائه سیستم ها، نرم
              افزارها، سخت افزارها، خدمات تحت شبکه و اینترنت در ایران فعالیت می
              نماید. حیطه اصلی فعالیت این شرکت فناوری اطلاعات بوده و تلاش
              می‌نماید تا حوزه فعالیت را در این موضوع گسترش دهد. سرمایه اصلی
              برتینا نیروی انسانی متخصص و متعهد است که با پشتیبانی شبانه روزی
              توانسته است با افتخار میزبان بسیاری از سازمانهای دولتی، نیمه دولتی
              و شرکت های کوچک و بزرگ معتبر کشور باشد.
            </p>
          </div>
          <div className="max-lg:order-2 flex flex-wrap lg:gap-10 mt-4">
            {footerOptions.map((i) => (
              <FooterColumn key={i.id} data={i} />
            ))}
          </div>
          <div className="my-12 max-lg:order-3 lg:hidden">
            <Image
              src="/svg/slogan.svg"
              alt="slogan"
              width={900}
              height={250}
              priority={false}
              className="lg:hidden w-3/4 mx-auto mb-8"
            />
            <div className="flex flex-col-reverse lg:flex-row gap-8 lg:gap-4 items-center">
              <div className="flex flex-wrap gap-2 lg:gap-4 items-center justify-center">
                {footerIcons.map((i, index) => (
                  <Link
                    href="#"
                    key={index}
                    className="size-12 bg-[#D3D8E9] lg:bg-[#37468015] rounded-full flex items-center justify-center"
                  >
                    <Icons name={i} className="size-7 text-[#374680]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="max-lg:order-5 mt-10 flex flex-col lg:flex-row justify-between border-b-2 pb-4 border-solid border-white/10 lg:border-black/10">
            <div className="hidden lg:flex flex-col-reverse lg:flex-row gap-8 lg:gap-4 items-center">
              <div className="flex flex-wrap gap-2 lg:gap-4 items-center justify-center">
                {footerIcons.map((i, index) => (
                  <Link
                    href="#"
                    key={index}
                    className="size-12 bg-[#D3D8E9] lg:bg-[#37468015] rounded-full flex items-center justify-center"
                  >
                    <Icons name={i} className="size-7 text-[#374680]" />
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex flex-col lg:flex-row items-center mt-0 gap-2 overflow-hidden">
              <span className="lg:hidden font-semibold text-lg text-white font-yekan"></span>
              <div className="flex justify-center flex-wrap gap-2 mt-4 lg:mt-0">
                {customersLogosOptions.odd.slice(0, 7).map((i) => (
                  <Link
                    href="#"
                    key={i.id}
                    className="p-2 max-lg:basis-20 bg-white block h-[80px] lg:w-[80px] center-vh border border-black/20 rounded-md"
                  >
                    <Image
                      src={i.href}
                      alt="logos"
                      width={65}
                      height={65}
                      priority={false}
                      className="h-full w-full object-contain"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="max-lg:order-last w-full text-center pt-4 lg:pb-8">
            <span className="text-sm text-white/60 lg:text-[#374680] font-normal">
              استفاده از مطالب سایت برتینا، فقط برای مقاصد غیر تجاری و با ذکر
              منبع بلامانع است. کلیه حقوق این سایت متعلق به برتینا است.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
