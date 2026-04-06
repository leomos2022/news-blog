import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThumbsUp, faThumbsDown, faTrash } from '@fortawesome/free-solid-svg-icons';

export default function Button({ type, deleteFunction }) {
  const [likes, setLikes] = useState(0);

  const handleClick = () => {
    if (type === 'like') {
      setLikes(likes + 1);
    }
  };

  const handleDelete = () => {
    if (deleteFunction) {
      deleteFunction(); // Ejecutar función pasada como prop para eliminar el artículo
    }
  };

  let customClass;
  let customIcon;
  let buttonText;
  let customFunction;

  switch (type) {
    case 'like':
      customClass = 'btn btn-success btn-lg'; // Botón verde para "Me gusta"
      customIcon = faThumbsUp;
      buttonText = likes;
      customFunction = handleClick;
      break;
    case 'dislike':
      customClass = 'btn btn-danger btn-lg'; // Botón rojo para "No me gusta"
      customIcon = faThumbsDown;
      buttonText = "0";
      customFunction = handleClick;
      break;
    case 'delete':
      customClass = 'btn btn-warning btn-lg'; // Botón amarillo para "Eliminar" para resaltar la acción
      customIcon = faTrash;
      buttonText = ''; // 
      customFunction = handleDelete;
      break;
    default:
      customClass = 'btn btn-primary btn-lg'; // Botón azul predeterminado
      customIcon = faTrash; 
      buttonText = 'Botón'; 
      customFunction = () => {}; // Función predeterminada vacía
  }

  return (
    <button className={customClass} onClick={customFunction}>
      <FontAwesomeIcon icon={customIcon} />
      {buttonText && <span className="ms-2">{buttonText}</span>} {/* Muestra el texto si no está vacío */}
    </button>
  );
}
