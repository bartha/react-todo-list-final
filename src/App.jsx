// src/App.jsx

import React, { useState } from 'react'; 
import './App.css'; 
import TareaItem from './components/TareaItem'; 

function App() {
  
  // 1. Estados principales
  const [tareas, setTareas] = useState([]); 
  const [nuevaTarea, setNuevaTarea] = useState('');

  // 2. Control del Input (PARA QUE PUEDAS ESCRIBIR)
  const handleInputChange = (e) => {
    setNuevaTarea(e.target.value); // <--- ESTO ES CLAVE PARA QUE EL INPUT RECIBA TEXTO
  };

  // 3. Función Agregar (PARA QUE SE AÑADA LA TAREA)
  const agregarTarea = () => {
    if (nuevaTarea.trim() === '') {
      // alert('La tarea no puede estar vacía.'); // Comentado para no interrumpir con alerts
      return;
    }

    const tareaNueva = {
      id: Date.now(), 
      texto: nuevaTarea.trim(),
    };

    setTareas([...tareas, tareaNueva]); // <--- ESTO AÑADE LA TAREA A LA LISTA
    setNuevaTarea(''); // Limpia el input después de agregar
  };

  // 4. Función Eliminar
  const eliminarTarea = (idAEliminar) => {
    const tareasActualizadas = tareas.filter(tarea => tarea.id !== idAEliminar);
    setTareas(tareasActualizadas);
  };

  return (
    <div className="todo-app-container">
      <h1>Mini Proyecto: Lista de Tareas (React)</h1>
      
      {/* Input y Botón para Agregar */}
      <div className="input-container">
        <input
          type="text"
          placeholder="Escribe una nueva tarea..."
          value={nuevaTarea} 
          onChange={handleInputChange} // <--- ¡MUY IMPORTANTE! PARA QUE EL INPUT FUNCIONE
          onKeyPress={(e) => { 
            if (e.key === 'Enter') {
              agregarTarea();
            }
          }}
        />
        <button onClick={agregarTarea}>Agregar Tarea</button>
      </div>

      {/* Lista de Tareas */}
      <ul className="tarea-list">
        {tareas.length === 0 ? (
          <p className="empty-message">¡Añade tu primera tarea!</p>
        ) : (
          tareas.map(tarea => (
            <TareaItem 
              key={tarea.id} 
              tarea={tarea} 
              eliminarTarea={eliminarTarea} 
            />
          ))
        )}
      </ul>
      <p style={{ marginTop: '30px', fontWeight: 'bold', textAlign: 'center' }}>
        Mini Proyecto de React completado.
      </p>
    </div>
  );
}

export default App;