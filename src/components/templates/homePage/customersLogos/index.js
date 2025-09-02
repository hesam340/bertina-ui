import { customersLogosOptions } from "@/core/constants/customersLogosOptions";
import CustomersLogosSwiper from "@/components/atoms/swipers/CustomersLogosSwiper";

function CustomersLogos() {
  return (
    <section className="relative flex pb-24 flex-col overflow-hidden justify-center items-center">
      <div className="absolute max-w-[1396px] top-0 w-full h-full bg-gradient-to-r from-[#F8F9F9] from-5% via-transparent via-50% to-[#F8F9F9] to-95% z-10"></div>
      <div className="container h-full flex gap-14 items-center justify-center flex-col mx-auto screenHandler">
        <span className="text-[#354281] font-bold text-[20px] md:text-[30px] mt-7 text-center z-20 font-yekan">
          تعدادی از مشتریان ما در چند سال گذشته
        </span>
        <div className="flex w-full flex-col gap-3 justify-center items-center">
          <CustomersLogosSwiper type="odd" data={customersLogosOptions.odd} />
          <CustomersLogosSwiper type="even" data={customersLogosOptions.even} />
          <CustomersLogosSwiper type="odd" data={customersLogosOptions.odd} />
        </div>
      </div>
    </section>
  );
}

export default CustomersLogos;
