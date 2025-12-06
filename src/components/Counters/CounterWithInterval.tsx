import { useRef, useState } from "react";

const CounterWithInterval = () => {

    const [count, setCount] = useState<number>(0);

    const MIN = 0;
    const MAX = 10;

    const intervelRef = useRef<number | null>(null);


    const start = (type: 'dec' | 'inc') => {
        if (intervelRef.current) return;
        intervelRef.current = setInterval(()=> {
            setCount((prev) =>{
                if (type === 'dec' && prev > MIN) { prev = prev - 1}
                else if(type === 'inc' && prev < MAX) { prev = prev + 1};
                return prev;
            })
        }, 1000);
    }

    const stop = () => {
        if(intervelRef.current) {
            clearInterval(intervelRef.current);
            intervelRef.current = null;
        }
    }

    return(
        <div style={{
            display:"flex", 
            width: "100%",
            height: "200px",
            justifyContent: "center",
            alignItems: "center",
            gap: "1rem"
            }}>
            <button 
                onMouseDown={()=>start('dec')} 
                onMouseLeave={stop} 
                onMouseUp={stop}
            >
                -
            </button>
            <span>{count}</span>
            <button     
                onMouseDown={()=>start('inc')} 
                onMouseLeave={stop} 
                onMouseUp={stop}
            >+</button>
        </div>
    )

}

export default CounterWithInterval; 