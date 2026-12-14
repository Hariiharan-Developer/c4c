"use client";

import { useSyncExternalStore } from "react";
import Select, {
  type MultiValue,
  type SingleValue,
  type StylesConfig,
} from "react-select";

const emptySubscribe = () => () => {};

function usePortalTarget(): HTMLElement | null {
  return useSyncExternalStore(
    emptySubscribe,
    () => document.body,
    () => null
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

interface CommonFieldProps {
  id: string;
  instanceId: string;
  options: SelectOption[];
  placeholder?: string;
  isSearchable?: boolean;
  hasError?: boolean;
  ariaLabel?: string;
}

interface SelectFieldProps extends CommonFieldProps {
  value: string;
  onChange: (value: string) => void;
}

interface MultiSelectFieldProps extends CommonFieldProps {
  values: string[];
  onChange: (values: string[]) => void;
}

function getBaseSelectStyles<IsMulti extends boolean>(
  hasError: boolean
): StylesConfig<SelectOption, IsMulti> {
  return {
    control: (base, state) => ({
      ...base,
      minHeight: "44px",
      borderRadius: "0.75rem",
      backgroundColor: "var(--c4c-background)",
      borderColor: state.isFocused
        ? "var(--c4c-primary)"
        : hasError
          ? "var(--c4c-primary)"
          : "var(--c4c-border)",
      boxShadow: state.isFocused
        ? "0 0 0 2px color-mix(in srgb, var(--c4c-primary) 20%, transparent)"
        : "none",
      cursor: "pointer",
      fontSize: "0.875rem",
      fontWeight: 500,
      "&:hover": {
        borderColor: "var(--c4c-primary)",
      },
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "0.25rem 0.65rem",
      gap: "0.25rem",
    }),
    singleValue: (base) => ({
      ...base,
      color: "var(--c4c-heading)",
    }),
    multiValue: (base) => ({
      ...base,
      borderRadius: "0.5rem",
      backgroundColor: "var(--c4c-light-blue)",
      border: "1px solid var(--c4c-border)",
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: "var(--c4c-heading)",
      fontWeight: 600,
      fontSize: "0.75rem",
      padding: "2px 6px",
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: "var(--c4c-primary)",
      borderRadius: "0 0.5rem 0.5rem 0",
      "&:hover": {
        backgroundColor: "var(--c4c-primary)",
        color: "#ffffff",
      },
    }),
    placeholder: (base) => ({
      ...base,
      color: "var(--c4c-muted)",
    }),
    input: (base) => ({
      ...base,
      color: "var(--c4c-heading)",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    dropdownIndicator: (base, state) => ({
      ...base,
      color: state.isFocused ? "var(--c4c-primary)" : "var(--c4c-muted)",
      "&:hover": {
        color: "var(--c4c-primary)",
      },
    }),
    menu: (base) => ({
      ...base,
      borderRadius: "0.75rem",
      backgroundColor: "var(--c4c-card)",
      border: "1px solid var(--c4c-border)",
      boxShadow: "var(--shadow-card-hover)",
      overflow: "hidden",
      zIndex: 50,
    }),
    menuPortal: (base) => ({
      ...base,
      zIndex: 60,
    }),
    menuList: (base) => ({
      ...base,
      padding: "0.25rem",
      maxHeight: "220px",
    }),
    option: (base, state) => ({
      ...base,
      borderRadius: "0.5rem",
      fontSize: "0.875rem",
      fontWeight: state.isSelected ? 600 : 500,
      cursor: "pointer",
      backgroundColor: state.isSelected
        ? "var(--c4c-primary)"
        : state.isFocused
          ? "var(--c4c-light-blue)"
          : "transparent",
      color: state.isSelected ? "#ffffff" : "var(--c4c-heading)",
      "&:active": {
        backgroundColor: "var(--c4c-primary)",
        color: "#ffffff",
      },
    }),
  };
}

export function SelectField({
  id,
  instanceId,
  options,
  value,
  onChange,
  placeholder = "Select...",
  isSearchable = false,
  hasError = false,
  ariaLabel,
}: SelectFieldProps) {
  const portalTarget = usePortalTarget();
  const selectedOption = options.find((opt) => opt.value === value) ?? null;

  const handleChange = (option: SingleValue<SelectOption>) => {
    if (option) {
      onChange(option.value);
    }
  };

  return (
    <Select<SelectOption, false>
      inputId={id}
      instanceId={instanceId}
      options={options}
      value={selectedOption}
      onChange={handleChange}
      placeholder={placeholder}
      isSearchable={isSearchable}
      aria-label={ariaLabel}
      menuPlacement="auto"
      menuPortalTarget={portalTarget}
      styles={getBaseSelectStyles<false>(hasError)}
    />
  );
}

export function MultiSelectField({
  id,
  instanceId,
  options,
  values,
  onChange,
  placeholder = "Select vehicles...",
  isSearchable = false,
  hasError = false,
  ariaLabel,
}: MultiSelectFieldProps) {
  const portalTarget = usePortalTarget();
  const selectedOptions = options.filter((opt) => values.includes(opt.value));

  const handleChange = (next: MultiValue<SelectOption>) => {
    onChange(next.map((item) => item.value));
  };

  return (
    <Select<SelectOption, true>
      isMulti
      closeMenuOnSelect={false}
      inputId={id}
      instanceId={instanceId}
      options={options}
      value={selectedOptions}
      onChange={handleChange}
      placeholder={placeholder}
      isSearchable={isSearchable}
      aria-label={ariaLabel}
      menuPlacement="auto"
      menuPortalTarget={portalTarget}
      styles={getBaseSelectStyles<true>(hasError)}
    />
  );
}
