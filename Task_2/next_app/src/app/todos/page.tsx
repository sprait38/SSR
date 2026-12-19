import TodosList from "@/components/TodosList/TodosList";

export const metadata = {
  title: "Todos | Skillbox M9",
  description: "Список задач",
};

export default function TodosPage() {
  return (
    <div className="page-wrapper">
      <h1>Todos</h1>
      <TodosList />
    </div>
  );
}