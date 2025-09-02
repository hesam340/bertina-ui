import Link from "next/link";
import Image from "next/image";

function GoogleAds() {
  return (
    <section className="relative flex py-14 md:pb-24 md:pt-16 flex-col bg-white">
      <div className="container h-full flex gap-x-24 gap-y-14 items-center justify-center flex-col lg:flex-row mx-auto screenHandler">
        <div className="basis-1/2 flex flex-col gap-4">
          <h2 className="text-[20px] md:text-[26px] font-semibold text-[#354281] font-yekan">
            سرویس تبلیغات گوگل با برتینا
          </h2>
          <p className="text-[#484848] opacity-70 text-[16px] leading-9 md:leading-10 font-medium text-justify">
            تبلیغات Google ads پربازده‌ترین نوع تبلیغات هستند که امکان دیده‌ شدن
            در همه جا و تجربه‌ای فوق‌العاده را برای شما فراهم می‌کنند. با
            تبلیغات گوگل ادز می‌توانید در کمترین زمان در صفحه اول نتایج گوگل
            قرار بگیرید و یا میزان نصب اپلیکیشن خود را چندین برابر کنید. برتینا
            خدمات گوگل ادز را در سه دسته تبلیغات سرچ گوگل، درون اپ و تبلیغات
            ویدئویی با مشاوره رایگان جهت بهینه‌سازی تبلیغات به شما ارائه می‌دهد.
          </p>
          <Link
            href="#"
            className="mt-3 py-4 px-6 text-white bg-primary rounded-[10px] flex items-center justify-center gap-2 w-fit"
          >
            <span className="text-[14px]">تبلیغات در گوگل ادز </span>
          </Link>
        </div>
        <div className="w-full lg:w-1/2 grid grid-cols-2 gap-5 *:w-full *:bg-[#F5F6FA] *:rounded-[20px] *:p-4 *:py-6 *:lg:p-8 *:items-center *:md:items-start *:gap-x-5 *:max-lg:text-center *:flex *:flex-col">
          <div>
            <div className="w-[45px] sm:w-[54px]">
              <Image
                src="/images/04.webp"
                alt="banner-ads"
                width={200}
                height={200}
                priority={false}
                className="w-full"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="mt-4 text-[16px] md:text-xl font-medium text-gray-900 mb-2">
                تبلیغات بنری
              </h3>
              <p className="text-sm text-gray-600">Banner ads</p>
            </div>
          </div>
          <div>
            <div className="w-[45px] sm:w-[54px]">
              <Image
                src="/images/05.webp"
                alt="ads"
                width={200}
                height={200}
                priority={false}
                className="w-full"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="mt-4 text-[16px] md:text-xl font-medium text-gray-900 mb-2">
                تبلیغات اپ
              </h3>
              <p className="text-sm text-gray-600">App ads</p>
            </div>
          </div>
          <div>
            <div className="w-[45px] sm:w-[54px]">
              <Image
                src="/images/06.webp"
                alt="google"
                width={200}
                height={200}
                priority={false}
                className="w-full"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="mt-4 text-[16px] md:text-xl font-medium text-gray-900 mb-2">
                تبلیغات سرچ گوگل
              </h3>
              <p className="text-sm text-gray-600">Search results ads</p>
            </div>
          </div>
          <div>
            <div className="w-[45px] sm:w-[54px]">
              <Image
                src="/images/07.webp"
                alt="youtube"
                width={200}
                height={200}
                priority={false}
                className="w-full"
              />
            </div>
            <div className="flex flex-col">
              <h3 className="mt-4 text-[16px] md:text-xl font-medium text-gray-900 mb-2">
                تبلیغات ویدیویی
              </h3>
              <p className="text-sm text-gray-600">Video ads</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GoogleAds;
