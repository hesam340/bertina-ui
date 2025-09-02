import Image from "next/image";
import Link from "next/link";

function Migration() {
  return (
    <section className="relative flex py-10 md:pt-24 md:pb-16 flex-col">
      <div className="container h-full flex gap-x-24 gap-y-14 items-center justify-center flex-col lg:flex-row mx-auto screenHandler">
        <Image
          src="/images/migration-image.webp"
          width={400}
          height={400}
          alt="migration"
          priority={false}
          className="w-full sm:w-[70%] lg:w-[40%]"
        />
        <div className="basis-1/2 flex flex-col gap-2">
          <h2 className="max-lg:text-center text-[20px] md:text-[26px] font-semibold text-[#354281] font-yekan">
            مهاجرت به برتینا، تجربه یک سفر شیرین
          </h2>
          <p className="text-[#484848] opacity-70 text-[16px] leading-9 md:leading-10 font-medium text-justify">
            با انتقال سایت و دامنه خود به برتینا، از مزایای ویژه‌ای بهره‌مند
            خواهید شد که فراتر از یک میزبانی ساده است. امنیت بالا، پشتیبانی ۲۴
            ساعته واقعی، پنل مدیریتی قدرتمند و امکان مدیریت یکپارچه هاست و دامنه
            تنها بخشی از امکاناتی هستند که در برتینا دریافت می‌کنید. ما تضمین
            می‌کنیم که فرآیند انتقال سایت شما کاملاً بی‌دغدغه و با رعایت اصول
            امنیتی انجام شود و تیم ما از آغاز تا پایان مراحل در کنار شما خواهد
            بود.
            <br />
            در صورتی که مالک دامنه هستید، تنها با ارائه کد EPP می‌توانید دامنه
            خود را به برتینا منتقل کنید و از تجربه‌ای متفاوت در مدیریت سایت
            بهره‌مند شوید.
          </p>
          <Link
            href="#"
            className="w-fit mx-auto lg:mx-0 mt-4 min-w-[120px] flex items-center justify-center text-[16px] py-4 px-6 rounded-[8px] transition-all duration-500 hover:shadow-2xl hover:shadow-primary bg-primary text-white"
          >
            انتقال‌دامنه
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Migration;
