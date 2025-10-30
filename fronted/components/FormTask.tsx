// 🟢 ESTE ARCHIVO ESTÁ CORRECTO
"use client";
import React, { useState } from "react"; 
import { useRouter } from "next/navigation";

const FormTask: React.FC = () => {
    
    const [title, setTitle] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const rest = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tasks/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title,       
                description  
            }),
        });

        const data = await rest.json();
        console.log(data);
        router.refresh();
        
        // Limpiar el formulario
        setTitle('');
        setDescription('');
    };

    return (
        <div className="bg-slate-200 p-7 h-fit">
            <form onSubmit={handleSubmit}>
                <h1 className="text-black font-bold">Añadir Tarea</h1>
                <label htmlFor="title" className="text-xs text-black">
                    Title:
                </label>
                <input
                    type="text"
                    name="title"
                    id="title" 
                    placeholder="Task title"
                    className="bg-slate-400 rounded-md p-2 mb-2 block w-full text-slate-900"
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setTitle(e.target.value)
                    }
                    value={title} // Controlar el input
                />
                <label htmlFor="description" className="text-xs text-black">
                    Description:
                </label>
                <textarea
                    name="description"
                    id="description" 
                    placeholder="Task description"
                    className="bg-slate-400 rounded-md p-2 mb-2 block w-full text-slate-900"
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                        setDescription(e.target.value)
                    }
                    value={description} // Controlar el input
                ></textarea>
                <button
                    type="submit"
                    className="bg-indigo-500 text-white rounded-md p-2 block w-full"
                >
                    Save
                </button>
            </form>
        </div>
    );
} 

export default FormTask;