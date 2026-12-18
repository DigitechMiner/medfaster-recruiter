import { useMemo } from "react";
import { useMetadataStore } from "@/stores/metadataStore";
import {
  formatCanadianPlaceType,
  getCitiesForProvince,
  type CanadianProvinceOption,
} from "@/utils/constant/metadata";

export type CanadianCitySelectOption = {
  label: string;
  value: string;
  type?: string;
  /** Display label for the place type (City / Town). */
  typeLabel?: string;
};

export function useCanadianCitySelectOptions(provinceValue?: string | null) {
  const provinceOptions = useMetadataStore((state) => state.provinceOptions);

  return useMemo<CanadianCitySelectOption[]>(
    () =>
      getCitiesForProvince(
        provinceOptions as CanadianProvinceOption[],
        provinceValue,
      ).map((city) => {
        const typeLabel = formatCanadianPlaceType(city.type);
        return {
          label: city.label,
          value: city.value,
          type: city.type,
          typeLabel: typeLabel || undefined,
        };
      }),
    [provinceOptions, provinceValue],
  );
}
