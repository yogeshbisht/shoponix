"use client";

import BrandLogo from "@/components/brand-logo";
import Link from "next/link";
import {
  HeartIcon,
  SearchIcon,
  ShoppingCartIcon,
  UserIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MENU_ITEMS } from "@/constants";

const AppHeader = () => {
  const onSearchProducts = () => {
    console.log("Search");
  };

  const showUserProfile = () => {
    console.log("User Profile");
  };

  const showWishlist = () => {
    console.log("Wishlist");
  };

  const showCart = () => {
    console.log("Cart");
  };

  const headerActions = [
    {
      name: "Search",
      icon: SearchIcon,
      action: onSearchProducts,
    },
    {
      name: "Account",
      icon: UserIcon,
      action: showUserProfile,
    },
    {
      name: "Wishlist",
      icon: HeartIcon,
      action: showWishlist,
    },
    {
      name: "Cart",
      icon: ShoppingCartIcon,
      action: showCart,
    },
  ];

  return (
    <div className="h-20 px-12 border-b bg-secondary">
      <div className="flex justify-between items-center h-full">
        <BrandLogo />
        <div className="flex items-center gap-4 flex-1 justify-center">
          {MENU_ITEMS.map((item) => (
            <Link
              href={item.url}
              key={item.name}
              className="px-2 hover:opacity-80 transition-opacity"
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4 flex-1 justify-end">
          {headerActions.map((item) => (
            <Button
              key={item.name}
              onClick={item.action}
              variant="ghost"
              size="icon"
            >
              <item.icon className="size-5" />
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppHeader;
