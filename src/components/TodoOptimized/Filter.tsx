import { memo } from "react";

import type { filterOptionT } from "./types";
const Filter = ({options, onFilterChange}: {options: filterOptionT[], onFilterChange: (value: string)=>void}) => {
    
    return(
        <select onChange={e=>onFilterChange(e.target.value)}>
            <option value='all'>All</option>
            {options.map(e =><option key={e.value}>{e.displayName}</option>)}
        </select>
    )
}
export default memo(Filter);