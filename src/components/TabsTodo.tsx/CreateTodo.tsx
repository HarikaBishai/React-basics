import { memo, useState } from "react"

type propsT = {
    handleCreateTodo: (value: string) => void;
}
const CreateTodo = ({handleCreateTodo}: propsT) => {
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(text) {
            handleCreateTodo(text);
            setText('');
        }
    }
    return(
        <form onSubmit={handleSubmit} style={{display:"flex", gap:"0.5rem", alignItems: 'center'}}>
            <span style={{fontWeight: 700}}>Create Todo:</span>
            <input 
                value={text} onChange={e=> setText(e.target.value)}
                style={{
                    border: '1px solid #ccc',
                    padding: '6px 12px',
                    borderRadius: '4px'
                    
                }}
                placeholder="Enter Todo"
            />
            <button 
                type="submit"
                style={{
                    padding: '6px 12px',
                    borderRadius: '4px',
                    color: "white",
                    backgroundColor: '#007bff',
                    border: 'none'
                    
                }}
            >Add</button>
        </form>
    )
}

export default memo(CreateTodo); 