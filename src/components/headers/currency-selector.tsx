import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { COUNTRY_CURRENCIES } from "@/constants";

const CurrencySelector = () => {
  const getCountryWithCurrencySymbol = (country: {
    code: string;
    name: string;
    currency: string;
  }) => {
    const { name, currency } = country;
    const currencySymbol = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    })
      .format(0)
      .replace(/\d/, "")
      .replace(/0/g, "")
      .replace(".", "");
    return `${currency} (${currencySymbol}) | ${name}`;
  };

  return (
    <Select defaultValue="us">
      <SelectTrigger className="text-xs border-none outline-none w-[200px]">
        <SelectValue placeholder="Select your currency" />
      </SelectTrigger>
      <SelectContent>
        {COUNTRY_CURRENCIES.map((country) => (
          <SelectItem
            key={country.code}
            value={country.code}
            className="text-xs"
          >
            <span className={`fi fi-${country.code} mr-2`}></span>
            {getCountryWithCurrencySymbol(country)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default CurrencySelector;
