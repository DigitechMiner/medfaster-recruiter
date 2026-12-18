/**
 * ============================================================================
 * METADATA.TS - SINGLE SOURCE OF TRUTH FOR FORM/DROPDOWN CONSTANTS
 * ============================================================================
 */
import canadianProvinces from './location.json'
export const metaData = {
  version: '1.6.0',
  data: {
    // =========================
    // Common
    // =========================
    gender: [
      { id: 1, label: 'Male', value: 'male' },
      { id: 2, label: 'Female', value: 'female' },
      { id: 3, label: 'Other', value: 'other' },
    ],

    job_types: [
      { id: 1, label: 'Full Time', value: 'full_time' },
      { id: 2, label: 'Part Time', value: 'part_time' },
      { id: 3, label: 'Casual', value: 'casual' },
    ],

    /** Work experience employment types (same shape as job_types; includes internship) */
    work_experience_employment_types: [
      { id: 1, label: 'Full Time', value: 'full_time' },
      { id: 2, label: 'Part Time', value: 'part_time' },
      { id: 3, label: 'Casual', value: 'casual' },
      { id: 4, label: 'Internship', value: 'internship' },
    ],

    countryList: [
      {
        id: 1,
        label: 'Canada',
        value: 'CA',
        dial_code: '+1',
        flag: '🇨🇦',
      },
      {
        id: 2,
        label: 'India',
        value: 'IN',
        dial_code: '+91',
        flag: '🇮🇳',
      },
    ],

    social_media_platforms: [
      { id: 1, label: 'LinkedIn', value: 'linkedin' },
      { id: 2, label: 'Portfolio Website', value: 'portfolio' },
      { id: 3, label: 'Other', value: 'other' },
    ],

    canadian_provinces: canadianProvinces,

    work_eligibility: [
      {
        id: 1,
        label: 'Canadian Citizen',
        value: 'canadian_citizen',
      },
      {
        id: 2,
        label: 'Permanent Resident',
        value: 'permanent_resident',
      },
      {
        id: 3,
        label: 'Work Permit Holder',
        value: 'work_permit_holder',
      },
    ],

    shift_types: [
      { id: 1, label: 'Morning', value: 'morning' },
      { id: 2, label: 'Evening', value: 'evening' },
      { id: 3, label: 'Night', value: 'night' },
      { id: 4, label: 'General', value: 'general' },
    ],

    interview_types: [
      { id: 1, label: 'Self Interview', value: 'SELF' },
      { id: 2, label: 'Job Interview', value: 'JOB' },
    ],

    // =========================
    // Documents (unchanged – already structured well)
    // =========================
    candidateCommonRequiredIdentityDocument: [
      {
        id: 0,
        type: 'passport',
        label: 'Passport',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['CA'],
        isRequired: true,
      },
    ],

    nonCanadianCandidateDocument: [
      {
        id: 0,
        type: 'permanent_resident_card',
        label: 'Permanent Resident (PR) Card',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['IN', 'CA'],
        isRequired: false,
      },
      {
        id: 1,
        type: 'work_permit',
        label: 'Work Permit',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['IN', 'CA'],
        isRequired: false,
      },
    ],

    professionalCertificates: [
      {
        type: 'medical_license',
        label: 'Medical License',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['CA'],
        isRequired: true,
      },
      {
        type: 'first_aid_certificate',
        label: 'First Aid Certificate',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['CA'],
        isRequired: true,
      },
      {
        type: 'professional_liability_insurance',
        label: 'Professional Liability Insurance',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['CA'],
        isRequired: true,
      },
      {
        type: 'flu_vaccination_certificate',
        label: 'Flu Vaccination Certificate',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['CA'],
        isRequired: true,
      },
      {
        type: 'covid_vaccination_certificate',
        label: 'COVID Vaccination Certificate',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['CA'],
        isRequired: true,
      },
      {
        type: 'tb_screening_certificate',
        label: 'TB Screening Certificate',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['CA'],
        isRequired: true,
      },
      {
        type: 'criminal_record',
        label: 'Criminal Record Check Less Than 6 month',
        sides: 1,
        personal_dropdown: true,
        unique: true,
        countries_allowed: ['CA'],
        isRequired: true,
      },
    ],
  },
}

export const DEFAULT_NEIGHBORHOOD_TYPES = [
  "Independent Living",
  "Assisted Living",
  "Dementia / Memory Care",
  "Complex Dementia Care",
  "Adult Mental Health",
  "Long-term Care",
  "Palliative Care / Hospice Care",
  "Transitional / Post-acute Rehab",
];

export const CDSW_NEIGHBORHOOD_TYPES = [
  "Group Home / Community Residential Home",
  "Intermediate Care / Community Care Facility for Developmental Disabilities",
  "Supported Independent Living (SIL)",
  "Board-and-Care / Adult Foster Care Homes",
  "Specialized Nursing Homes / Skilled Nursing for Disabilities",
  "Rehabilitation and Step-down Residential Care Programs",
];

type MetadataLabelValueOption = {
  label: string;
  value: string;
};

export type CanadianPlaceType = "city" | "town";

export type CanadianCityOption = {
  id: number | string;
  label: string;
  value: string;
  type?: CanadianPlaceType | string;
};

export function formatCanadianPlaceType(
  type?: string | null,
): string {
  if (!type?.trim()) return "";
  const normalized = type.trim().toLowerCase();
  if (normalized === "city") return "City";
  if (normalized === "town") return "Town";
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export type CanadianProvinceOption = {
  id: number | string;
  label: string;
  value: string;
  abvName?: string;
  cities?: CanadianCityOption[];
};

type JobTypeOption = { id: number; label: string; value: string };

/** Cities for a province value, label, or abbreviation. */
export function getCitiesForProvince(
  provinces: readonly CanadianProvinceOption[],
  provinceValue?: string | null,
): CanadianCityOption[] {
  if (!provinceValue?.trim()) return [];

  const normalized = provinceValue.trim().toLowerCase().replace(/-/g, "_");
  const province = provinces.find((option) => {
    const abv = (option.abvName ?? "").toLowerCase();
    return (
      option.value === normalized ||
      option.label.toLowerCase() === normalized ||
      abv === normalized ||
      abv === provinceValue.trim().toLowerCase()
    );
  });

  return province?.cities ?? [];
}

export function getCityLabel(
  provinces: readonly CanadianProvinceOption[],
  provinceValue: string | null | undefined,
  cityValue: string | null | undefined,
): string {
  if (!cityValue) return "";
  const cities = getCitiesForProvince(provinces, provinceValue);
  const normalizedCity = cityValue.trim().toLowerCase().replace(/-/g, "_");
  const match = cities.find(
    (city) =>
      city.value === cityValue ||
      city.value === normalizedCity ||
      city.label === cityValue ||
      city.label.toLowerCase() === normalizedCity,
  );
  if (match) return match.label;

  return cityValue
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function getJobTypeLabel(value: string): string {
  if (!value?.trim()) return "";
  const trimmed = value.trim();
  const found = metaData.data.job_types.find(
    (opt: JobTypeOption) => opt.value === trimmed,
  );
  if (found) return found.label;
  return trimmed
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function getProvinceLabel(value: string): string {
  if (!value?.trim()) return "";
  const trimmed = value.trim();
  const found = metaData.data.canadian_provinces.find(
    (opt: CanadianProvinceOption) =>
      opt.value === trimmed.toLowerCase() ||
      opt.label === trimmed ||
      opt.abvName?.toUpperCase() === trimmed.toUpperCase(),
  );
  if (found) return found.label;
  return trimmed
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function getMetadataLabel(
  options: readonly MetadataLabelValueOption[],
  value: string | null | undefined,
): string {
  if (!value) return "";
  return (
    options.find((option) => option.value === value || option.label === value)?.label ??
    value
  );
}

export function getMetadataValue(
  options: readonly MetadataLabelValueOption[],
  labelOrValue: string | null | undefined,
): string | undefined {
  if (!labelOrValue) return undefined;
  return options.find(
    (option) => option.value === labelOrValue || option.label === labelOrValue,
  )?.value;
}

// ============================================================================
// PROVINCE CONVERTERS
// ============================================================================

export function convertProvinceToFrontend(backendValue: string | null | undefined): string | undefined {
  return getMetadataValue(metaData.data.canadian_provinces, backendValue);
}

// ✅ Use this for jobs (snake_case)
export const convertProvinceToJobBackend = (province: string | undefined): string | null => {
  if (!province) return null;
  return (
    getMetadataValue(metaData.data.canadian_provinces, province) ??
    province.toLowerCase().replace(/\s+/g, "_")
  );
};
