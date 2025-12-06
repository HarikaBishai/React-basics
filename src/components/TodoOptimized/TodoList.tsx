import { memo } from "react";
import type { todoT, TodoStatusT } from "./types";
import { TodoStatus, StatusColorMap } from "./types";
const TodoList = ({todos, updateStatus}: {todos: todoT[], updateStatus: (id: number, status: TodoStatusT)=> void}) => {
    return (
        
        <div style={{width: '50%', marginTop: '10px'}}>
            <table style={{borderCollapse: 'collapse'}}>
                <thead>
                    <tr>
                        <td style={cellStyle}>ID</td>
                        <td style={cellStyle}>Todo</td>
                        <td style={cellStyle}>Status</td>
                        <td style={cellStyle}>Created At</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        todos.map(todo=>{
                            return (
                                <tr key={todo.id}>
                                    <td style={cellStyle}>{todo.id}</td>
                                    <td style={cellStyle}>{todo.text}</td>
                                    <td style={cellStyle}>
                                        <select 
                                            value={todo.status} 
                                            onChange={e => updateStatus(todo.id, e.target.value as TodoStatusT)}
                                            style={{
                                                backgroundColor: StatusColorMap[todo.status],
                                                color: "white",
                                                border: "none",
                                                cursor: "pointer",
                                                fontWeight: 600,
                                                borderRadius: '6px',
                                                padding: '4px 8px'
                                            }}
                                        >
                                            <option value={TodoStatus.NOT_STARTED} style={optionStyle(TodoStatus.NOT_STARTED)}>{TodoStatus.NOT_STARTED}</option>
                                            <option value={TodoStatus.IN_PROGRESS} style={optionStyle(TodoStatus.IN_PROGRESS)}>{TodoStatus.IN_PROGRESS}</option>
                                            <option value={TodoStatus.COMPLETED} style={optionStyle(TodoStatus.COMPLETED)}>{TodoStatus.COMPLETED}</option>
                                        </select>
                                        </td>
                                    <td style={cellStyle}>{new Date(todo.createdAt).toLocaleString()}</td>
                                </tr>
                            )

                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

const cellStyle = {
    border: '1px solid black',
    padding: '8px',
    textAlign: 'left' as const
}

const optionStyle = (status: TodoStatusT) =>{
    return {backgroundColor: StatusColorMap[status]}
}

export default memo(TodoList);