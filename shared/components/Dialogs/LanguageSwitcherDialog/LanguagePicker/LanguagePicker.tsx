import useLanguageSwitcher from "@/shared/hooks/use-langauge-switcher/use-language-swticher.hook";
import { FC, useMemo } from "react";
import LanguagePickerItem from "@/shared/components/Dialogs/LanguageSwitcherDialog/LanguagePickerItem/LanguagePickerItem";

interface Props {
  search: string;
}

const LanguagePicker: FC<Props> = (props) => {
  const { onSelectChange, isPending, locale, locales } = useLanguageSwitcher();

  const filteredLocales = useMemo(
    () =>
      locales.filter((l) =>
        l.label.toLowerCase().includes(props.search.toLowerCase()),
      ),
    [locales, props.search],
  );

  if (isPending) {
    return null;
  }

  return (
    <div className="px-6 pb-6 flex flex-col gap-2 overflow-y-auto max-h-[60vh]">
      {filteredLocales.map((localeItem) => (
        <LanguagePickerItem
          key={localeItem.key}
          value={localeItem.key}
          label={localeItem.label}
          onSelect={onSelectChange}
        />
      ))}
    </div>
  );
};

export default LanguagePicker;
