import Link from "next/link";

import { Icons } from "@/core/utils/icons";
import MobileNavList from "@/components/atoms/MobileNavList";
import { navOptions, navTitles } from "@/core/constants/navOptions";

function MobileNav() {
  return (
    <nav className="w-full z-50 fixed bottom-0 top-[121px] left-0 right-0 transition-all duration-500 block lg:hidden bg-white">
      <div className="overflow-auto px-4 h-full">
        <div className="py-6 border-b-2 border-b-primary/15 ">
          <div className="bg-primary/15 rounded-[15px] h-14 flex justify-center items-stretch text-white p-2">
            <Link
              href="#"
              className="basis-0 flex-grow text-primary flex items-center justify-center gap-1.5 text-[14px] font-medium"
            >
              <Icons name="login" className="size-7 text-primary" />
              ورود
            </Link>
            <Link
              href="#"
              className="shadow-lg shadow-primary/40 bg-primary rounded-[10px] basis-0 flex-grow text-white flex items-center justify-center gap-1.5 text-[14px] font-medium"
            >
              <Icons name="signin" className="size-5 text-white" />
              ثبت نام
            </Link>
          </div>
        </div>
        <ul className="mb-[130px] flex flex-col">
          {navTitles.map((item, index) => (
            <li key={index}>
              <details className="group">
                <summary className="cursor-pointer list-none font-yekan font-medium flex justify-between rounded-[10px] px-3 py-4 transition-all group-open:bg-[#e6e8f3] group-open:text-primary">
                  {item.fa}
                  {!item.en ? (
                    ""
                  ) : (
                    <Icons
                      name="arrowDown"
                      className="size-6 text-black/20 transition-all group-open:rotate-180 group-open:text-primary"
                    />
                  )}
                </summary>
                <ul className="py-2">
                  {navOptions[item.en]?.map((i, index) => (
                    <MobileNavList key={index} data={i} />
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default MobileNav;
