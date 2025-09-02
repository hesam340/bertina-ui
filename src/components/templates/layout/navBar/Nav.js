import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Icons } from "@/core/utils/icons";
import NavList from "@/components/atoms/NavList";
import { domainPrice, navOptions } from "@/core/constants/navOptions";

function Nav() {
  return (
    <nav className="w-full !hidden lg:!block flex-1">
      <ul className="text-[14px] pl-4 flex">
        <NavList title="هاست" data={navOptions.host} />
        <Domain />
        <NavList title="تبلیغات‌در‌گوگل" data={navOptions.google} />
        <NavList title="سرور" data={navOptions.server} />
        <li className="flex group/menuitem items-center px-3">
          <div className="relative flex items-center cursor-pointer w-full">
            <span className="text-black/70 font-normal font-yekan group-hover/menuitem:text-black/60">
              <Link href="#" className="group-hover/menuitem:text-primary">ایمیل‌سازمانی</Link>
            </span>
          </div>
        </li>
        <li className="flex group/menuitem items-center px-3">
          <div className="relative flex items-center cursor-pointer w-full">
            <span className="text-black/70 font-normal font-yekan group-hover/menuitem:text-black/60">
              <Link href="#" className="group-hover/menuitem:text-primary">خرید‌SSL</Link>
            </span>
          </div>
        </li>
        <NavList title="درباره‌ما" data={navOptions.aboutUs} />
      </ul>
    </nav>
  );
}

export default Nav;

export function Domain() {
  return (
    <li className="flex group/menuitem items-center px-3">
      <div className="relative flex items-center cursor-pointer w-full">
        <span className="text-black/70 font-normal font-yekan group-hover/menuitem:text-primary">
          دامنه
        </span>
        <div className="mr-1 after:absolute after:left-0 after:w-full after:h-14 after:bg-transparent after:content-['']">
          <Icons
            name="arrowDown"
            className="text-black/60 size-4 transition-all duration-300 group-hover/menuitem:rotate-180"
          />
        </div>
      </div>
      <div className="sub-menu hidden gap-8 p-6 group-hover/menuitem:flex hover:flex">
        <div className="flex flex-col gap-2 basis-8/12">
          <span className="font-semibold text-primary text-lg">
            دامنه دلخواه خود را به راحتی ثبت کنید
          </span>
          <p className="text-dark text-justify leading-relaxed">
            دامنه خود را با آسودگی خاطر و به راحتی در برتینا ثبت نمایید. شرکت
            برتینا با استفاده از اعتبار بین‌المللی خود و همکاری با بهترین و
            معتبرترین رجیسترارهای خارجی در ارائه خدمات مربوط به ثبت/تمدید/انتقال
            دامنه‌های بین‌المللی پیشرو می‌باشد. شرکت برتینا امکان ثبت تمامی
            پسوند‌های رایج و خاص را با بهترین قیمت و پشتیبانی کامل ارائه
            می‌نماید.
          </p>
          <div className="flex gap-4 mt-4">
            {navOptions.domain.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="flex-1 text-base font-semibold text-primary text-center bg-[#F0F1F8] rounded-lg py-3 hover:bg-primary transition-all hover:text-white"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="basis-4/12 flex flex-col gap-4">
          <div className="flex gap-4 items-center bg-[#e2eaf7] p-2 rounded-xl">
            <button className="bg-primary text-white p-2 rounded-lg flex items-center text-sm cursor-pointer gap-2">
              <Icons
                name="search"
                className="text-white size-4 text-lg leading-4"
              />
              جستجو
            </button>
            <input
              type="text"
              dir="ltr"
              className="bg-transparent flex-1 focus-visible:outline-none focus-visible:border-none"
            />
            <span className="text-primary font-semibold select-none pl-2">
              .WWW
            </span>
          </div>
          <div className="flex gap-4 justify-between">
            {domainPrice.map((item) => (
              <React.Fragment key={item.id}>
                <span className="font-medium text-base *:block">
                  <span>{item.price}</span>
                  <span className="text-primary">{item.title}</span>
                </span>
              </React.Fragment>
            ))}
          </div>
          <div>
            <Image
              src="/images/domain-names.webp"
              alt="domain-names"
              width={400}
              height={200}
              className="rounded-lg w-full h-full"
            />
          </div>
        </div>
      </div>
    </li>
  );
}
