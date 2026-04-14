import { FieldValues } from "react-hook-form";
import Input, {InputProps} from "@/components/ui/input/Input";
import SearchIcon from "@/components/ui/icons/SearchIcon";


const SearchInput = <T extends FieldValues>(props: InputProps<T>) => {
  return (
    <Input
      {...props}
      image={<SearchIcon width="24px" height="24px"/>}/>
  );

}

export default SearchInput;
