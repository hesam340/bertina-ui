import ServicesSwiper from "@/components/atoms/swipers/ServicesSwiper";

function Services() {
  return (
    <section>
      <div className="container mx-auto screenHandler">
        <h2 className="text-[25px] mb-10 md:text-[26px] text-center font-bold text-[#444d89] font-yekan">
          سرویس های تخصصی برتینا{" "}
        </h2>
      </div>
      <div className="lg:container mx-auto screenHandler">
        <div className="w-full no-scrollbar overflow-x-auto">
          <ServicesSwiper />
        </div>
      </div>
    </section>
  );
}

export default Services;
