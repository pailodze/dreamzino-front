import {FC} from "react";
import {CopyIcon} from "@heroui/shared-icons";
import {copyString} from "@/shared/helpers/copy-string";

interface Props {
  value: string
}

const TagWithCopy: FC<Props> = ({value}) => {

  return (
    value ? (
      <div className="bg-surface-contrast-light-20 rounded-full px-3.5 py-2 flex items-center gap-2 cursor-pointer" onClick={() => copyString(value)}>
        {value.split('',10)}...
        <CopyIcon />
      </div>
    ) : (
      <div className="bg-surface-contrast-light-20 rounded-full px-3.5 py-2 flex items-center gap-2">
        N/A
      </div>
    )
  )
}

export default TagWithCopy;
