import { memo } from "react";
import type { filterOptionT } from "./types"

type FilterProps = {
    options: filterOptionT[],
    onMultiSelectChange: (values: string[]) => void
}

const MultiSelect = ({options, onMultiSelectChange}:FilterProps) => {

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedValues = Array.from(e.target.selectedOptions, (ele)=>ele.value);
        onMultiSelectChange(selectedValues)
    }
    return <>
     <select multiple  onChange={handleChange}>
        <option value='all'>All</option>
        {
            options.map(e=>
                <option key={e.value} value={e.value}>{e.displayName}</option>
            )
        }
     </select>
    </>
}

export default memo(MultiSelect);