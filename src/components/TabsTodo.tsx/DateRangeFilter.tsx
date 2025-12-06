import { useState } from "react";

const DateRangeFilter = ({handleDateRangeFilter}: {handleDateRangeFilter:(from: string, to: string )=>void}) => {
    const [from, setFrom] = useState<string>('');
    const [to, setTo] = useState<string>('');
    const [error, setError] = useState<string>('');
    const handleApplyFilter = () => {
        setError('');
        if(!from && !to) {
            handleDateRangeFilter('', '');
            return;
        }
        if(!from) {
            return setError('Select From Date');
        }
        if(!to) {
            return setError('Select To Date');
        }
        const fromDate = new Date(from);
        const toDate = new Date(to);
        if (fromDate > toDate) {
            return setError('From Date should be smaller than to date');
        } else {
            handleDateRangeFilter(from, to)
        }
        
    }

    return <div style={{display: "flex", gap: '0.5rem', marginTop: "10px"}}>
        <div>
            <span>From:</span>
            <input type="date" onChange={(e)=>setFrom(e.target.value)} value={from}/>
        </div>
        <div>
            <span>To:</span>
            <input type="date" onChange={(e)=>setTo(e.target.value)} value={to}/>
        </div>
        <button onClick={handleApplyFilter}>Apply filter</button>
        {error && <span style={{color:"red"}}>{error}</span>}
    </div>
}

export default DateRangeFilter;