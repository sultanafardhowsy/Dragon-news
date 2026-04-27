'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const Navlink = ({href,children,className}) => {
const pathname = usePathname();
console.log('pathname',pathname,href);
// const isActive =
//     href === "/"
//       ? pathname === "/"
//       : pathname === href || pathname.startsWith(href + "/");
// console.log(isActive);

const isActive = href === pathname;

    return (
        <Link
      href={href}
      className={`${className}
       ${isActive
          ? "border-b-2 border-purple-500"
          : ""
      }`}
    >
      {children}
    </Link>
    );
};

export default Navlink;