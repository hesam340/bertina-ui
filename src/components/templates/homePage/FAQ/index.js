import Link from "next/link";

import { Icons } from "@/core/utils/icons";
import { faqOptions } from "@/core/constants/faqOptions";

function FAQ() {
  return (
    <section className="relative flex py-14 md:py-24 flex-col">
      <div className="container h-full flex gap-10 items-center justify-center flex-col mx-auto screenHandler">
        <div className="flex w-full justify-center lg:justify-between items-center gap-5 flex-wrap">
          <h2 className="text-[#354281] font-semibold text-[20px] md:text-[26px] font-yekan">
            پرسش‌های متداول
          </h2>
          <Link
            href="#"
            className="hidden px-5 py-3 bg-[#E7E9F2] text-primary lg:flex items-center justify-center gap-3 rounded-[8px]"
          >
            <span className="text-[16px]">سوالات بیشتر</span>
            <Icons name="arrowDown" className="rotate-90 size-[20px]" />
          </Link>
        </div>
        <div className="flex w-full flex-col gap-4">
          {faqOptions.map((i) => (
            <details
              key={i.id}
              className="group bg-[#F3F3F8] rounded-[10px] px-4 py-4 pb-4 w-full flex flex-col transition-all duration-300 [&_summary::-webkit-details-marker]:hidden open:bg-[#c5cae366]"
            >
              <summary className="cursor-pointer transition-all duration-300 flex items-center justify-between font-medium mr-2 text-primary text-[14px] md:text-[20px] lg:text-xl lg:mr-0 lg:basis-auto basis-4/5">
                {i.header}
                <Icons
                  name="arrowDown"
                  className="size-[20px] text-primary group-open:rotate-180 transition-all duration-300"
                />
              </summary>
              <div className="overflow-hidden transition-[max-height] duration-700 ease-in-out max-h-0 group-open:max-h-[1000px]">
                <p className="text-[14px] lg:text-[16px] rounded-lg w-full text-justify bg-[#F5F6FA] transition-all duration-400 p-5 mt-5 leading-8 text-dark font-medium">
                  {i.content}
                  {i.plus ? (
                    <>
                      <br />
                      <Link
                        href="#"
                        className="text-[#f7a340] hover:text-[#f58b21]"
                      >
                        {i.plus}
                      </Link>
                    </>
                  ) : (
                    ""
                  )}
                  {i.id === 10 ? (
                    <>
                      <Link
                        href="#"
                        className="text-[#f7a340] hover:text-[#f58b21]"
                      >
                        ۰۲۱-۴۹۱۳۵
                      </Link>
                      تماس بگیرید. همچنین می‌توانید از{" "}
                      <Link
                        href="#"
                        className="text-[#f7a340] hover:text-[#f58b21]"
                      >
                        اینجا
                      </Link>{" "}
                      نسبت به ارسال تیکت برای دپارتمان مورد نظر خود اقدام کنید.
                    </>
                  ) : (
                    ""
                  )}
                </p>
              </div>
            </details>
          ))}
        </div>
        <Link
          href="#"
          className="lg:hidden px-5 py-3 bg-[#E7E9F2] text-primary flex items-center justify-center gap-3 rounded-[8px]"
        >
          <span className="text-base">سوالات بیشتر</span>
          <Icons name="arrowDown" className="rotate-90 size-[20px]" />
        </Link>
      </div>
    </section>
  );
}

export default FAQ;
