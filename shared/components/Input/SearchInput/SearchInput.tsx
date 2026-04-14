import { FieldValues } from "react-hook-form";
import Input, {InputProps} from "@/shared/components/Input/Input";
import SearchIcon from "@/shared/components/Icons/SearchIcon";


const SearchInput = <T extends FieldValues>(props: InputProps<T>) => {
  return (
    <Input
      {...props}
      image={<SearchIcon width="24px" height="24px"/>}/>
  );

}

export default SearchInput;
