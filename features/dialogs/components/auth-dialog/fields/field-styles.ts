export const FIELD_BASE =
    "flex items-center h-12 rounded-xl bg-[#151822] border pl-4 pr-4 gap-3 transition-colors";
export const FIELD_OK = "border-secondary-stroke focus-within:border-primary/60";
export const FIELD_ERROR = "border-error";
export const FIELD_ICON = "text-secondary-icon flex-shrink-0 flex items-center justify-center w-[14px]";
export const FIELD_INPUT =
    "flex-1 min-w-0 h-full bg-transparent border-0 outline-none font-montserrat font-semibold text-[14px] leading-[1.5em] text-white placeholder:text-text-secondary";
export const fieldWrapperClass = (hasError: boolean) =>
    `${FIELD_BASE} ${hasError ? FIELD_ERROR : FIELD_OK}`;
