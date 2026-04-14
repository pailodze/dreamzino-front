import useSWR from "swr";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { ITag } from "@/shared/types/interfaces/tag.interface";
import TagItem from "@/shared/components/Dialogs/SearchDialog/components/SearchDropdown/components/Tags/components/TagItem/TagItem";
import SearchDropdownSection from "@/shared/components/Dialogs/SearchDialog/components/SearchDropdown/components/SearchDropdownSection/SearchDropdownSection";

const Tags = () => {
  const { data: tags, isLoading } = useSWR("tags", baseFetch<ITag[], true>);

  return (
    <SearchDropdownSection heading={{ title: "Tags" }}>
      <div className="flex items-center flex-wrap gap-3">
        {isLoading && (
          <div className={"flex items-center justify-center w-full"}>
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {tags &&
          tags.data &&
          tags.data.map((tag) => (
            <TagItem slug={tag.slug} key={tag.slug} title={tag.name} />
          ))}
      </div>
    </SearchDropdownSection>
  );
};

export default Tags;
