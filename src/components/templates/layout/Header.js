"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Icons } from "@/core/utils/icons";
import NavBar from "@/templates/layout/navBar/index";

function Header() {
  useEffect(() => {
    let lastScroll = 0;
    const header = document.getElementById("header");
    const specialNews = document.getElementById("special-news");

    window.addEventListener("scroll", () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll) {
        header.classList.add("-translate-y-full");
      } else {
        header.classList.remove("-translate-y-full");
        if (currentScroll === 0) {
          specialNews.classList.remove("hidden");
        } else {
          specialNews.classList.add("hidden");
        }
      }

      lastScroll = currentScroll;
    });
  }, []);

  return (
    <header
      id="header"
      className="bg-white border-b border-solid border-black/20 inset-x-0 fixed top-0 z-50 w-full duration-300 transition-all"
    >
      <div id="special-news" className="bg-[#F0F1F5] flex justify-between">
        <div className="py-4 container mx-auto flex items-center justify-between screenHandler">
          <div>
            <div className="flex gap-2 items-center">
              <Icons
                name="article"
                className="text-primary ml-2 size-6 inline-block"
              />
              <div className="size-4 bg-primary/20 rounded-full flex justify-center items-center">
                <div className="size-2 bg-primary rounded-full"></div>
              </div>
              <span className="hidden lg:block font-medium text-lg font-yekan text-primary [word-spacing:3px]">
                خبر ویژه:
              </span>
              <Link
                target="_blank"
                href="#"
                className="font-medium text-sm lg:text-sm text-primary/75"
              >
                شماره تلفنهای جدید پشتیبانی برتینا: ۴۹۱۳۵-۰۲۱ و ۴۹۱۶۹۰۰۰-۰۲۱
              </Link>
            </div>
          </div>
          <div className="flex items-center divide-x divide-x-reverse divide-primary/50">
            <Link
              href="#"
              className="pl-3 hidden lg:flex rounded-[10px] font-medium text-base text-primary/60"
            >
              <Icons
                name="chat"
                className="text-primary size-5 inline-block ml-1.5"
              />
              <span>ارسال تیکت</span>
            </Link>
            <Link
              href="#"
              className="pr-3 hidden lg:flex text-primary/60 font-medium text-base"
            >
              <Icons
                name="list"
                className="text-primary size-5 inline-block ml-2"
              />
              <span>وبلاگ</span>
            </Link>
          </div>
        </div>
      </div>
      <NavBar />
    </header>
  );
}

export default Header;
