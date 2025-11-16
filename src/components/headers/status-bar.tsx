"use client";

import Link from "next/link";
import { AnchorIcon } from "lucide-react";
import CurrencySelector from "./currency-selector";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/constants";
import { useTheme } from "next-themes";

const StatusBar = () => {
  const { theme } = useTheme();

  return (
    <div className="h-12 bg-secondary px-12">
      <div className="flex h-full justify-between items-center">
        <div className="flex items-center gap-4 flex-1">
          {SOCIAL_LINKS.map((link) => (
            <Link href={link.url} key={link.name}>
              <Image
                src={`/brands/${link.icon}-${
                  theme === "dark" ? "dark" : "light"
                }.svg`}
                alt={link.name}
                width={16}
                height={16}
              />
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-1 justify-center">
          <AnchorIcon className="size-3.5" />
          <span className="text-xs">Free shipping on orders over $50</span>
        </div>
        <div className="flex items-center flex-1 justify-end">
          <CurrencySelector />
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
