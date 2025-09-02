import Image from "next/image";

import UsersCommentsSwiper from "@/components/atoms/swipers/UsersCommentsSwiper";

function UsersComments() {
  return (
    <section className="relative flex py-14 md:pb-20 md:pt-8 flex-col">
      <div className="container h-full flex items-center justify-center flex-col mx-auto screenHandler">
        <div className="flex items-center justify-center w-[50px] h-[50px] rounded-[10px] bg-[#505FAA1C]">
          <Image
            src="/images/comma.webp"
            alt="comma"
            width={100}
            height={100}
            priority={false}
            className="w-[25px]"
          />
        </div>
        <h2 className="text-[#354281] font-semibold text-[20px] md:text-[30px] mt-7 mb-12 text-center font-yekan">
          آنچه مشتریان درباره ما می‌گویند
        </h2>
        <UsersCommentsSwiper />
      </div>
    </section>
  );
}

export default UsersComments;
