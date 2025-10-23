// src/components/TareaItem.jsx

import React from 'react';

// Recibe la tarea y la función de eliminación como props
const TareaItem = ({ tarea, eliminarTarea }) => {
  return (
    <li className="tarea-item">
      <span className="tarea-text">{tarea.texto}</span>
      {/* Botón de Eliminar que llama a la función pasada por el componente App */}
      <button 
        onClick={() => eliminarTarea(tarea.id)} 
        className="delete-btn"
      >
        &times;
      </button>
    </li>
  );
};

export default TareaItem;