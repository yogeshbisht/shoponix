import { ShoppingBagIcon } from "lucide-react";
import Link from "next/link";

const BrandLogo = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 hover:opacity-80 transition-opacity"
    >
      <ShoppingBagIcon className="size-6" />
      <span className="text-2xl font-medium">shoponix.</span>
    </Link>
  );
};

export default BrandLogo;
