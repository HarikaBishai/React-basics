import { memo, useState } from "react";

const CreateTodo = ({handleCreateTodo}: {handleCreateTodo: (todo: string) => void}) => {

    const [todo, setTodo] = useState('');

    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleCreateTodo(todo);
        setTodo('');
    }

    return(
        <div style={{display: "flex", gap: '1rem', alignItems: 'center', padding: '10px 0'}}>
            <div style={{fontWeight: 500}}>Create Todo:</div>
            <form onSubmit={handleSubmit} style={{display: "flex", gap: '0.5rem'}}>
                <input style={{padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc', outline: 'None'}}
                    type="text" 
                    placeholder="Enter Todo" 
                    value={todo} 
                    onChange={(e)=>setTodo(e.target.value)}
                />
                <button 
                    type="submit"
                    style={{
                        padding: '6px 12px',
                        backgroundColor: '#007bff',
                        color: '#fff',
                        border: 'None',
                        borderRadius: '4px',
                        cursor: "pointer"

                    }}
                >Add</button>
            </form>
            
            
        </div>
    )

}

export default memo(CreateTodo);