import { useEffect, useState } from "react";
import CreateTodo from "./CreateTodo";
import TodoList from "./TodoList";
import type { todoT, TodoStatusT, filterOptionT } from "./types";
import { TodoStatus } from "./types";
import Filter from "./Filter";
import MultiSelect from "./MultiSelect";

const TodoPage = () => {

    const [todos, setTodos] = useState<todoT[]>(()=>{
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : []
    });

    const [filter, setFilter] = useState<string>('all');
    const [filterTodos, setFilteredTodos] = useState<todoT[]>([])

    const [multiSelectFilter, setMultiSelectFilter] = useState<string[]>(['all']);


    const handleCreateTodo = (value: string) => {
        const newTodo: todoT = {
            id: Date.now(),
            text: value,
            status: TodoStatus.NOT_STARTED,
            createdAt: new Date().toISOString()
        }
        setTodos(prev => [...prev, newTodo]);
    }

    const updateStatus = (id: number, status: TodoStatusT) => {
        setTodos(prev => 
            prev.map(todo => 
                todo.id === id ?  {...todo, status} : todo   
            )
           
        )
    }

    const options:filterOptionT[] = Object.values(TodoStatus).map((e)=>{
        return ({
            displayName: e,
            value:  e
        }) 
    })

    useEffect(()=>{
        localStorage.setItem('todos', JSON.stringify(todos))
    }, [todos])

    useEffect(()=>{
        if (filter == 'all') {
            setFilteredTodos(todos);
        } else {
            setFilteredTodos(todos.filter(e=> e.status === filter));
        }
    }, [todos, filter])

    const onFilterChange = (value:string) => {
        setFilter(value)
    }

    const onMultiSelectChange = (values: string[]) => {
        setMultiSelectFilter(values);
    }

    useEffect(()=>{
        console.log(multiSelectFilter)
        if(multiSelectFilter.includes('all')) {
            setFilteredTodos(todos);
        } else {
            setFilteredTodos(todos.filter(e=> multiSelectFilter.includes(e.status)))
        }
    }, [todos, multiSelectFilter])

    return(
        <div style={{margin: '10px'}}>
            <CreateTodo handleCreateTodo={handleCreateTodo} />
            <div style={{display: "flex"}}>
                <div>
                    Single Select: <Filter options={options} onFilterChange={onFilterChange}/>

                </div>
                <div>
                    Multi Select: <MultiSelect options={options} onMultiSelectChange={onMultiSelectChange}/>
                </div>
               
            </div>
           
            <TodoList todos={filterTodos} updateStatus={updateStatus}/>
        </div>
    )
    
}

export default TodoPage;