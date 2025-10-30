import FormTask from "@/components/FormTask";
import ListTask from "@/components/ListTask";

function HomePage() {
  return (
    <main className="container mx-auto">
      <h1>Task app</h1>
      <div className="flex gap-x-10">
      <FormTask />
      <ListTask />

      </div>
      

    
    </main>
  );
}
export default HomePage;