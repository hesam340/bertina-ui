import Link from "next/link";

import { Icons } from "@/core/utils/icons";

function NavList({ data, title }) {
  return (
    <li className="flex group/menuitem items-center px-3">
      <div className="relative flex items-center cursor-pointer w-full">
        <span className="text-black/70 font-normal font-yekan group-hover/menuitem:text-primary">
          {title}
        </span>
        <div className="mr-1 after:absolute after:left-0 after:w-full after:h-14 after:bg-transparent after:content-['']">
          <Icons
            name="arrowDown"
            className="text-black/60 size-4 transition-all duration-300 group-hover/menuitem:rotate-180"
          />
        </div>
      </div>
      <ul className="hidden sub-menu grid-cols-3 gap-x-4 gap-y-8 p-6 group-hover/menuitem:grid hover:grid">
        {data.map((item) => (
          <li key={item.id}>
            <Link href="#" className="flex group gap-4">
              <span className="size-12 flex items-center justify-center group-hover:bg-primary transition-all bg-[#e2eaf7] rounded-lg">
                {item.icon}
              </span>
              <div className="flex flex-col">
                <span className="font-medium text-primary text-base">
                  {item.title}
                </span>
                <span className="text-dark text-opacity-70 text-sm">
                  {item.desc}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default NavList;
