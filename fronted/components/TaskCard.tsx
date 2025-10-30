// 🟢 ESTE ARCHIVO DEBE TENER "use client"
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

// Definir la interfaz para la Tarea
interface Task {
    id: number;
    title: string;
    description: string;
    done: boolean;
}

// Definir los Props que recibe el componente
interface TaskCardProps {
    task: Task;
}

// Usar React.FC para tipar el componente con sus props
const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
    
    const [edit, setEdit] = useState(false);
    
    // 1. Estados para guardar los valores mientras se edita
    const [newTitle, setNewTitle] = useState(task.title);
    const [newDescription, setNewDescription] = useState(task.description);
    
    const router = useRouter();

    const handleDelete = async () => {
        if (confirm('¿Eliminar esta tarea?')) {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${task.id}/`, {
                method: 'DELETE',
            });
            if (res.ok) {
                router.refresh(); // Refresca la lista (ListTask)
            } else {
                alert("Error al eliminar");
            }
        }
    };

    const handleTaskDone = async (id: number) => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${id}/done/`, {
            method: 'POST',
        }).then((res) => {
            if (res.ok) {
                router.refresh(); // Refresca la lista (ListTask)
            } else {
                alert("Error al actualizar");
            }
        });
    };

    // 2. Lógica de ACTUALIZACIÓN (para el botón "Guardar")
    const handleUpdate = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${task.id}/`, {
                method: 'PATCH', // Usamos PATCH para actualización parcial
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: newTitle,
                    description: newDescription,
                }),
            });
            
            if (!res.ok) throw new Error('No se pudo guardar');

            setEdit(false); // Salir del modo edición
            router.refresh(); // Refrescar la lista

        } catch (error) {
            console.error(error);
            alert("Error al guardar los cambios");
        }
    };

    // Función para cancelar la edición
    const handleCancelEdit = () => {
        setEdit(false);
        // Resetea los valores a los originales
        setNewTitle(task.title);
        setNewDescription(task.description);
    };

    return (
        <div
            className="bg-slate-500 px-4 py-3 mb-2 rounded-md flex justify-between items-center"
        >
            {/* Sección de la izquierda: Título y descripción */}
            <div>
                {
                    !edit ? (
                        // MODO VISTA
                        <h2 className="font-bold text-lg">{task.title} {task.done && <span>✅</span>}</h2>
                    ) : (
                        // MODO EDICIÓN
                        <input
                            type="text"
                            value={newTitle} // 3. Usar 'value' (input controlado)
                            onChange={(e) => setNewTitle(e.target.value)} // 3. Conectar al estado
                            className="bg-slate-200 rounded-md p-2 mb-2 block w-full text-slate-900"
                        />
                    )
                }
                {
                    !edit ? (
                        // MODO VISTA
                        <p className="text-slate-200">{task.description}</p>
                    ) : (
                        // MODO EDICIÓN
                        <textarea
                            value={newDescription} // 3. Usar 'value' (input controlado)
                            onChange={(e) => setNewDescription(e.target.value)} // 3. Conectar al estado
                            className="bg-slate-200 rounded-md p-2 mb-2 block w-full text-slate-900"
                        />
                    )
                }
            </div>

            {/* Sección de la derecha: Botones */}
            <div className="flex space-x-2">
                {
                    // 4. Lógica de botones separada
                    edit ? (
                        // MODO EDICIÓN: "Guardar" y "Cancelar"
                        <>
                            <button
                                className="bg-green-500 text-white px-3 py-1 rounded-md text-sm"
                                onClick={handleUpdate} // Llama a la función de guardado
                            >
                                Guardar
                            </button>
                            <button
                                className="bg-gray-600 text-white px-3 py-1 rounded-md text-sm"
                                onClick={handleCancelEdit} // Llama a la función de cancelar
                            >
                                Cancelar
                            </button>
                        </>
                    ) : (
                        // MODO VISTA: Botones normales
                        <>
                            <button
                                className={`text-white px-3 py-1 rounded-md text-sm ${task.done
                                        ? "bg-gray-500 cursor-not-allowed"
                                        : "bg-green-500 "
                                    }`}
                                onClick={() => handleTaskDone(task.id)}
                            >
                                {task.done ? "Completada" : "Marcar como hecha"}
                            </button>
                            <button
                                className="bg-red-500 text-white px-3 py-1 rounded-md text-sm"
                                onClick={handleDelete}
                            >
                                Eliminar
                            </button>
                            <button
                                className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm"
                                onClick={() => setEdit(true)} // Solo activa el modo edición
                            >
                                Actualizar
                            </button>
                        </>
                    )
                }
            </div>
        </div>
    );
}

export default TaskCard;