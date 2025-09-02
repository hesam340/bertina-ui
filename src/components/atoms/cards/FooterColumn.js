import Link from "next/link";

import { Icons } from "@/core/utils/icons";

function FooterColumn({ data }) {
  return (
    <div className="py-5 border-t-2 border-white/20 flex flex-col flex-1 basis-full lg:basis-0">
      <input type="checkbox" id={data.title} className="hidden peer" />

      <label
        htmlFor={data.title}
        className="flex items-center justify-between cursor-pointer"
      >
        <span className="font-yekan font-semibold text-lg text-white lg:text-[#374680] lg:cursor-default">
          {data.title}
        </span>
        <Icons
          name="plus"
          className="lg:hidden transition-all duration-300 text-white/95 size-8 peer-checked:rotate-45"
        />
      </label>

      <ul className="max-h-0 overflow-hidden transition-all duration-500 ease-in-out peer-checked:max-h-96 space-y-4 peer-checked:mt-4 lg:max-h-none lg:mt-4 lg:overflow-visible">
        {data.options.map((i, index) => (
          <li
            key={index}
            className="whitespace-pre-line text-white/60 lg:text-dark leading-normal"
          >
            <Link href="#">{i}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterColumn;
