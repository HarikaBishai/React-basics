import { useEffect, useState } from "react";

const DebounceSearch = () => {
    const [text, setText] = useState<string>('');
    const [debouncedText, setDebouncedText] = useState<string>('');
    const [isDebouncing, setIsDebouncing] = useState<boolean>(false);
    useEffect(()=>{
        setIsDebouncing(true);
        const timeID = setTimeout(()=> {
            setDebouncedText(text)
            setIsDebouncing(false)
        }, 1000)
        return () => {
            if(timeID!=null) {
                clearTimeout(timeID);
            }
        }
    },[text])



    return <div>
        <input 
            type="text" 
            value={text} 
            onChange={(e)=>setText(e.target.value)}
            placeholder="Search..."
        />

        {isDebouncing && <div>Searching ....</div>}
        {!isDebouncing && <div>debouncedText: {debouncedText}</div>}
    </div>
}

export default DebounceSearch;