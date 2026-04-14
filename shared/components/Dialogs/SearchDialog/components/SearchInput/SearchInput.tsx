import { InputSizeEnum } from "@/shared/components/Input/types/enums/input-size.enum";
import Input from "@/shared/components/Input/Input";
import SearchIcon from "@/shared/components/Icons/SearchIcon";
import useSearchStore from "@/shared/stores/search.store";
import TagItem from "@/shared/components/Dialogs/SearchDialog/components/SearchDropdown/components/Tags/components/TagItem/TagItem";
import React from "react";
import {useTranslations} from "next-intl";

const SearchInput = () => {
  const t = useTranslations();
  const {
    setIsSearchFocused,
    debouncedSearch,
    setDebouncedSearch,
    selectedTags,
    search,
    removeLatestTag,
  } = useSearchStore();
  // const { close } = useDialog();

  // const onClick = () => {
  //   close(DialogsEnum.SearchDialog, false);
  // };

  const onKeyUp = () => {
    if (search) return;
    removeLatestTag();
  };


  return (
    <div
      className="relative"
      style={{
        ["--custom-padding" as never]: `${selectedTags.length * (100 + 12) + 8}px`,
      }}
    >
      <Input
        onFocusChange={setIsSearchFocused}
        onKeyUp={(e) => {
          if (e.code !== "Backspace") return;
          onKeyUp();
        }}
        image={<SearchIcon />}
        placeholder={selectedTags.length ? "" : t('common.search')}
        className="!pr-1"
        classNames={{
          input: `!pl-[var(--custom-padding)]  py-[6px]`,
        }}
        onValueChange={setDebouncedSearch}
        value={debouncedSearch}
        size={InputSizeEnum.Large}
        // button={<PickRandomGameButton onClick={onClick} />}
      />
      <div className="absolute top-[calc(50%-16px)] left-[48px] flex gap-2">
        {selectedTags.map((tag) => (
          <TagItem
            key={tag.slug}
            slug={tag.slug}
            title={tag.name}
            showRemoveIcon={true}
          />
        ))}
      </div>
    </div>
  );
};

export default SearchInput;
