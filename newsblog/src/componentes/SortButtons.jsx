import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDownAZ, faArrowDownZA } from '@fortawesome/free-solid-svg-icons';

export default function SortButtons({ isAscAlpha, alphaSort }) {
  // Determina el icono a mostrar basado en el estado de isAscAlpha
  const customIcon = isAscAlpha ? faArrowDownZA : faArrowDownAZ;

  return (
    <div className="d-flex justify-content-center my-3">
      <button
        type="button"
        className="btn btn-secondary btn-lg"
        onClick={alphaSort}
      >
        <FontAwesomeIcon icon={customIcon} />
        <span className="ms-2">
          {isAscAlpha ? 'Ordenar Ascendente' : 'Ordenar Descendente'}
        </span>
      </button>
    </div>
  );
}
