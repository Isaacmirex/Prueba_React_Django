// 🔴 ¡ASEGÚRATE DE QUE NO HAYA "use client" EN ESTE ARCHIVO!

import React from 'react';
import TaskCard from './TaskCard'; // Importas el componente de cliente

// (Basado en el modelo que me mostraste antes)
interface Task {
  id: number;
  title: string;
  description: string;
  done: boolean;
}

// 2. Esta función de fetching SÍ funciona aquí
async function loadTask(): Promise<Task[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Failed to fetch tasks from API');
    }

    const tasks: Task[] = await res.json();
    return tasks;

  } catch (error) {
    console.error("Error loading tasks:", error);
    return [];
  }
}

// 5. Componente 'ListTask' (Componente de Servidor)
async function ListTask() {
  const tasks = await loadTask(); // Esto ahora funcionará
  console.log(tasks);

  // ... (tu lógica de if (tasks.length === 0)) ...
  
  return (
    <div className="bg-slate-700 p-4 w-full flex flex-col">
      <h1 className="text-2xl font-bold mb-4 text-white">Task List</h1>
      {tasks.map((task) => (
        <TaskCard task={task} key={task.id}/>
      ))}
    </div>
  );
}

export default ListTask;