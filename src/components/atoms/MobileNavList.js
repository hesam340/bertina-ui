import Link from "next/link";

function MobileNavList({ data }) {
  return (
    <li className="px-4 py-3 text-dark">
      <Link href="#" className="text-right cursor-pointer flex items-center">
        {data.mobIcon}
        {data.title}
      </Link>
    </li>
  );
}

export default MobileNavList;
