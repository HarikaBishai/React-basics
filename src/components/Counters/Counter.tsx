import  {useState} from 'react';

const Counter = () => {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount(prev => prev + 1);
    }

    const handleDecrement = () => {
        setCount(prev => prev - 1);
    }

    return(
        <div style={{display: "flex", gap: "1rem", alignItems:"center", width: '100%', height: '100px', justifyContent: 'center'}}>
            <button onClick={handleIncrement}>Increment</button>
            {count}
            <button onClick={handleDecrement}>Decrement</button>

        </div>
    )

}

export default Counter;