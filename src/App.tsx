// import Counter from "./components/Counters/Counter";
// import CounterWithInterval from "./components/Counters/CounterWithInterval";
// import StopWatch from "./components/Counters/StopWatch";
// import DebounceSearch from "./components/Search/DebounceSearch";
// import TodoPage from "./components/Todo/TodoPage";
// import TodoOptimizedPage from "./components/TodoOptimized/TodoPage";
// import TabsTodoPage from "./components/TabsTodo.tsx/TabsTodoPage";
// import TabsTodoPageWithConext from "./components/TabsTodoWithContext.tsx/TabsTodoPageWithConext";
// import GraphPage from "./GraphComponent/Graphpage";
// import LoginPage from "./Login/LoginPage";
// import AbortSafeSearch from "./components/AbortSafeSearch/AbortSafeSearch";
import { SearchProvider } from "./components/ContextSearch/SearchProvider";
import Search from "./components/ContextSearch/Search";
function App() {
  return (
    <div>
      {/* <Counter />
    <CounterWithInterval />
    <StopWatch />
    <DebounceSearch /> */}
      {/* <TodoPage /> */}
      {/* <TodoOptimizedPage /> */}
      {/* <TabsTodoPage /> */}
      {/* <TabsTodoPageWithConext /> */}
      {/* <GraphPage /> */}
      {/* <LoginPage /> */}
      {/* <AbortSafeSearch /> */}
      <SearchProvider>
        <Search />
      </SearchProvider>
    </div>
  );
}

export default App;
