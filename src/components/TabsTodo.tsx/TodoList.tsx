import { memo } from "react"
import type { TodoStatusT, todoT } from "./types"
import { TodoStatus } from "./types"
const TodoList = ({todos, updateStatus}: {todos:todoT[], updateStatus:(status: string, id: number)=>void}) => {
    return(
        <table style={{borderCollapse: 'collapse', marginTop: '10px'}}>
            <thead>
                <tr>
                    <td style={cellStyle}>ID</td>
                    <td style={cellStyle}>Todo</td>
                    <td style={cellStyle}>Status</td>
                    <td style={cellStyle}>Date</td>
                </tr>
            </thead>
            <tbody>
                {
                    todos.map(todo=>{
                        return(
                            <tr key={todo.id}>
                                <td style={cellStyle}>{todo.id}</td>
                                <td style={cellStyle}>{todo.text}</td>
                                <td style={cellStyle}>
                                    <select value={todo.status} onChange={(e)=>updateStatus(e.target.value as TodoStatusT, todo.id)}>
                                        {
                                            Object.values(TodoStatus).map(e=>{
                                                return(
                                                    <option key={e} value={e}>{e}</option>
                                                )
                                            })
                                        }
                                    </select>
                                </td>
                                <td style={cellStyle}>{new Date(todo.createdAt).toLocaleString()}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    )
}

export default memo(TodoList);

const cellStyle = {
    border: '1px solid black',
    padding: '8px',
    textAligh: 'left' as const
}