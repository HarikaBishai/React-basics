import { useRef, useState } from "react"

const StopWatch = () => {
    const [timer, setTimer] = useState<number>(0);

    const intervalRef = useRef<number | null>(null);

    const formatTime = () => {
        const hours = Math.floor(timer/3600);
        const minutes = Math.floor((timer%3600)/60)
        const seconds = Math.floor(timer%60);

       return [
        String(hours).padStart(2,'0'),
        String(minutes).padStart(2, '0'),
        String(seconds).padStart(2, '0')
       ].join(':');
        
    }

    const start = () => {
        if(intervalRef.current) return null;

        intervalRef.current = setInterval(()=> {
            setTimer((prev : number) => prev+1);
        }, 1000)
    }

    const stop = () => {
        if(intervalRef.current!==null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }

    const reset = () => {
        setTimer(0);
    }

    return(
        <div style={{display: "flex", gap: "1rem", justifyContent: "center", alignItems: "center", height: "200px"}}>
            {formatTime()}
            <button onClick={start}>Start</button>
            <button onClick={stop}>Stop</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default StopWatch;