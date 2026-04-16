import { FieldValues } from "react-hook-form";
import TextInput, {TextInputProps} from "@/components/ui/inputs/TextInput";
import SearchIcon from "@/components/ui/icons/SearchIcon";


const SearchInput = <T extends FieldValues>(props: TextInputProps<T>) => {
  return (
    <TextInput
      {...props}
      image={<SearchIcon width="24px" height="24px"/>}/>
  );

}

export default SearchInput;
