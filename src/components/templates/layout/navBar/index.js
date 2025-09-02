"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import { Icons } from "@/core/utils/icons";
import Nav from "@/templates/layout/navBar/Nav";
import MobileNav from "@/templates/layout/navBar/MobileNav";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="container mx-auto screenHandler flex flex-col py-2 lg:py-4">
      <div className="relative gap-4 flex items-center justify-between">
        {isOpen ? (
          <span
            onClick={() => setIsOpen(false)}
            className="block lg:hidden grow basis-0 font-extralight space-y-1 z-40 cursor-pointer text-[30px]"
          >
            x
          </span>
        ) : (
          <div
            onClick={() => setIsOpen(true)}
            className="block lg:hidden grow basis-0 space-y-1 z-40 cursor-pointer *:bg-[#374680] *:transition-all *:duration-500 *:h-0.5 *:rounded-sm *:block"
          >
            <span className="w-8"></span>
            <span className="w-6"></span>
            <span className="w-4"></span>
          </div>
        )}
        <Link href="/">
          <Image
            src="/images/logo.webp"
            width={100}
            height={100}
            alt="bertina"
            priority={true}
            className="max-w-12 h-full transition-all overflow-hidden"
          />
        </Link>
        <Nav />
        {isOpen && <MobileNav />}
        <div className="hidden lg:flex gap-4 items-center">
          <Link
            href="#"
            className="rounded-[10px] !text-[#f58b21] font-semibold text-xl flex items-center gap-1"
          >
            <span className="block text-nowrap">۰۲۱-۴۹۱۳۵</span>
            <Icons name="phone" className="size-6" />
          </Link>
          <div className="flex gap-2 border border-primary items-center text-primary py-2 px-4 rounded-[10px]">
            <Link href="#" className="font-medium flex items-center">ورود</Link>
            <div className="border-l border-primary border-solid h-5"></div>
            <Link href="#" className="font-medium">ثبت‌نام</Link>
          </div>
        </div>
        <div className="lg:hidden grow basis-0 flex items-center justify-end gap-4 *:inline-block *:cursor-pointer">
          <Link href="#" className="font-bold size-6">
            <Icons name="phone" className="text-primary" />
          </Link>
          <Link href="#" className="font-medium size-[26px]">
            <Icons name="profile" className="text-primary" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
