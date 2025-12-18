import { useCallback, useEffect, useMemo, useState } from "react";
import type { TodoStatusT, todoT } from "./types";
import { TodoStatus } from "./types";
import CreateTodo from "./CreateTodo";
import Tabs from "./Tabs";
import TodoList from "./TodoList";
import DateRangeFilter from "./DateRangeFilter";
import { endofDate, startofDate } from "./date";
import ThemeProvider from "./ThemeProvider";
import ThemeSetting from "./ThemeSetting";
const TabsTodoPageWithConext = () => {
  const [todos, setTodos] = useState<todoT[]>(() => {
    const storedData = localStorage.getItem("todos");
    return storedData ? JSON.parse(storedData) : [];
  });

  const [fromDate, setFromDate] = useState<Date | null>(null);
  const [toDate, setToDate] = useState<Date | null>(null);

  const [currentTab, setCurrentTab] = useState("All");
  const filteredTodos = useMemo(() => {
    let result = todos;

    if (currentTab != "All") {
      result = todos.filter((e) => e.status == currentTab);
    }
    if (fromDate && toDate) {
      result = result.filter((e) => new Date(e.createdAt) >= fromDate);
      result = result.filter((e) => new Date(e.createdAt) <= toDate);
    }
    return result;
  }, [todos, currentTab, fromDate, toDate]);

  const handleCreateTodo = useCallback((text: string) => {
    const newTodo = {
      text,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: TodoStatus.NOT_STARTED,
    };
    setTodos((prev) => [...prev, newTodo]);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const tabs = useMemo(
    () =>
      ["All", ...Object.values(TodoStatus)].map((e) => {
        return {
          displayName: e,
          value: e,
        };
      }),
    []
  );

  const handleTabChange = useCallback((value: string) => {
    setCurrentTab(value);
  }, []);

  const handleUpdateStatus = useCallback((status: string, id: number) => {
    setTodos((prev) =>
      prev.map((e) => {
        return e.id == id ? { ...e, status: status as TodoStatusT } : e;
      })
    );
  }, []);

  const handleDateRangeFilter = (from: string, to: string) => {
    if (!from && !to) {
      setFromDate(null);
      setToDate(null);
      return;
    }
    if (from && to) {
      setFromDate(startofDate(from));
      setToDate(endofDate(to));
    }
  };

  return (
    <ThemeProvider>
      <div style={{ margin: "10px" }}>
        <CreateTodo handleCreateTodo={handleCreateTodo} />
        <DateRangeFilter handleDateRangeFilter={handleDateRangeFilter} />
        <ThemeSetting />
        <Tabs currentTab={currentTab} tabs={tabs} onTabChange={handleTabChange}>
          <TodoList todos={filteredTodos} updateStatus={handleUpdateStatus} />
        </Tabs>
      </div>
    </ThemeProvider>
  );
};
export default TabsTodoPageWithConext;
