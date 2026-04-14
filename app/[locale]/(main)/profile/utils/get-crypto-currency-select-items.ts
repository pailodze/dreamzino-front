import { toKebabCase } from "@/shared/helpers/to-kebab-case.helper";
import { dictionariesService } from "@/shared/services/dictionaries.service";
import { ISelectItem } from "@/app/[locale]/(main)/profile/types/interfaces/select-item.interface";
import { ICryptoCurrency } from "@/shared/types/interfaces/crypto-currency.interface";

/**
 * Transforms a list of cryptocurrencies into select items for UI dropdowns.
 *
 * @param valueKey - The key of the cryptocurrency object to use as the value in the select item.
 *                   Must be a valid key of the `ICryptoCurrency` interface.
 *                   Defaults to `"name"`. Common values include `"id"`, `"symbol"`, etc.
 *
 * @returns A promise that resolves to an array of select items,
 *          with an "All" option prepended for universal selection.
 */
export const getCryptoCurrencySelectItems = async <
    K extends keyof ICryptoCurrency = "name"
>(
    valueKey: K = "name" as K
): Promise<ISelectItem[]> => {
  const cryptoCurrencies = await dictionariesService.getCryptoCurrencies();

  const selectItems: ISelectItem[] = cryptoCurrencies.data.map((currency) => ({
    label: currency.name,
    value: String(currency[valueKey]),
    imageSrc: `/icons/crypto/${toKebabCase(currency.name)}.svg`,
  }));

  selectItems.unshift({
    label: "All",
    value: "",
  });

  return selectItems;
};
