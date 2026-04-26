import Link from "next/link";
import React from "react";

const Sidebar = () => {
  return (
    <div className=" p-5 ">
      <ul className="flex flex-col gap-3">
        <Link href="/">
          <li>Dashboard</li>
        </Link>
        <Link href="/orders">
          <li>Orders</li>
        </Link>
      </ul>
    </div>
  );
};

export default Sidebar;
