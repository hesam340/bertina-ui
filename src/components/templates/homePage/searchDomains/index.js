import Image from "next/image";

import { Icons } from "@/core/utils/icons";
import SearchSwiper from "@/components/atoms/swipers/SearchSwiper";

function SearchDomains() {
  return (
    <section className="relative py-5 overflow-hidden flex flex-col justify-end md:justify-center max-lg:mt-12 mb-14 lg:mb-20">
      <div className="h-full flex items-center justify-center gap-5 flex-col">
        <div className="container flex gap-2 justify-center items-center mx-auto screenHandler">
          <span className="text-center text-base md:text-xl font-medium text-[#3b436d] font-yekan">
            همه چیز از انتخاب یک دامنه شروع می‌شود!{" "}
          </span>
          <Image
            src="/images/search-domain-arrow.webp"
            width={100}
            height={100}
            priority={true}
            className="hidden md:flex w-[54px] -z-10"
            alt="search-domain-arrow"
          />
        </div>
        <div className="flex w-full justify-center items-center after:content-[''] after:w-[5%] sm:after:w-[10%] md:after:w-[15%] after:h-[2px] after:bg-gradient-to-l after:from-[#C5CAE3] after:to-transparent after:flex-1 before:content-[''] before:w-[5%] sm:before:w-[10%] md:before:w-[15%] before:h-[2px] before:bg-gradient-to-r before:from-[#C5CAE3] before:to-transparent before:flex-1">
          <form className="relative overflow-hidden max-w-[1200px] bg-white flex items-center justify-center p-2 border-2 border-[#C5CAE3] rounded-[10px] w-[90%] sm:w-[80%] md:w-[70%] gap-5 ">
            <button className="bg-[#f58b21] rounded-[5px] flex items-center justify-center w-[40px] md:w-[50px] h-[40px] md:h-[50px]">
              <Icons name="search" className="text-white size-7" />
            </button>
            <input
              type="text"
              dir="ltr"
              placeholder="...دامنه مناسب خود را پیدا کنید"
              className="placeholder:font-normal bg-transparent outline-none border-none min-w-0 font-semibold flex-1 text-center text-[#444d89]"
            />
            <span className="text-primary text-[18px] font-semibold ml-2">
              .WWW
            </span>
          </form>
        </div>
        <div className="lg:container max-w-full no-scrollbar flex lg:justify-center gap-3 overflow-x-auto search-part">
          <div className="w-full no-scrollbar overflow-x-auto">
            <SearchSwiper />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SearchDomains;
