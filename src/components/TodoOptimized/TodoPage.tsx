import { useEffect, useState, useMemo, useCallback } from "react";
import CreateTodo from "./CreateTodo";
import TodoList from "./TodoList";
import type { todoT, TodoStatusT, filterOptionT } from "./types";
import { TodoStatus } from "./types";
import Filter from "./Filter";
import MultiSelect from "./MultiSelect";

const TodoOptimizedPage = () => {

    const [todos, setTodos] = useState<todoT[]>(()=>{
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : []
    });

    const [filter, setFilter] = useState<string>('all');
    const [multiSelectFilter, setMultiSelectFilter] = useState<string[]>(['all']);

    // Derived State
    // const [filterTodos, setFilteredTodos] = useState<todoT[]>([])
    //using useMemo
    //   useEffect(()=>{
    //     if (filter == 'all') {
    //         setFilteredTodos(todos);
    //     } else {
    //         setFilteredTodos(todos.filter(e=> e.status === filter));
    //     }
    // }, [todos, filter])

    // useEffect(()=>{
    //     console.log(multiSelectFilter)
    //     if(multiSelectFilter.includes('all')) {
    //         setFilteredTodos(todos);
    //     } else {
    //         setFilteredTodos(todos.filter(e=> multiSelectFilter.includes(e.status)))
    //     }
    // }, [todos, multiSelectFilter])

    const filterTodos = useMemo(() => {
        let result = todos;
        if (filter == 'all' || multiSelectFilter.includes('all')) {
            result =  todos;
        } else {
            const filterValues = new Set([...multiSelectFilter, filter])
            result = todos.filter(e=> filterValues.has(e.status));
        }
        return result;
    }, [todos, filter, multiSelectFilter])

    const handleCreateTodo = useCallback((value: string) => {
        const newTodo: todoT = {
            id: Date.now(),
            text: value,
            status: TodoStatus.NOT_STARTED,
            createdAt: new Date().toISOString()
        }
        setTodos(prev => [...prev, newTodo]);
    }, [])

    const updateStatus = useCallback((id: number, status: TodoStatusT) => {
        setTodos(prev => 
            prev.map(todo => 
                todo.id === id ?  {...todo, status} : todo   
            )
           
        )
    }, [])

    const options:filterOptionT[] = useMemo(() => {
        return Object.values(TodoStatus).map((e)=>{
            return ({
                displayName: e,
                value:  e
            }) 
    })}, [])

    useEffect(()=>{
        localStorage.setItem('todos', JSON.stringify(todos))
    }, [todos])

  

    const onFilterChange = useCallback((value:string) => {
        setFilter(value)
    }, [])

    const onMultiSelectChange = useCallback((values: string[]) => {
        setMultiSelectFilter(values);
    }, [])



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

export default TodoOptimizedPage;