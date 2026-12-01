import MainConst from "./compnents/MainConst";
import MainFilter from "./compnents/MainFilter";
import MainMore from "./compnents/MainMore";
import MainSort from "./compnents/MainSort";
import MainSprite from "./compnents/MainSprite";
import MainTasks from "./compnents/MainTasks";
import useSWR from "swr";

function App() {
  const { data: tasks, isLoading } = useSWR("tasks");

  console.log(tasks);
  return (
    <>
      <MainSprite />

      <main className="main">
        <MainConst />
        <MainFilter />

        <section className="board container">
          <MainSort />
          {!isLoading && <MainTasks tasks={tasks} />}
          <MainMore />
        </section>
      </main>
    </>
  );
}

export default App;
