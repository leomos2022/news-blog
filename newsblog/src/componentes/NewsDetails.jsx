import React from 'react';
import Imagen from '../ui/Imagen';
import Titulo from '../ui/Titulo';
import Descripcion from '../ui/Descripcion';
import Button from '../ui/Button';

export default function NewsDetails({ indice, newsFeed, goBack, eliminarNoticia }) {
  if (!newsFeed || indice < 0 || indice >= newsFeed.length) {
    return <p>Artículo no encontrado</p>;
  }

  const articulo = newsFeed[indice];

  const handleDelete = () => {
    eliminarNoticia(indice);
  };

  return (
    <div className="container col-xxl-8 px-4 py-5">
      <div className="row g-5 py-5">
        <div className="col-12">
          <Imagen urlImagen={articulo.urlImagen} />
          <Titulo titulo={articulo.titulo} />
          <Descripcion descripcion={articulo.descripcion} />
        </div>
      </div>
      <div className="d-grid gap-2 d-md-flex justify-content-md-start">
        <button
          type="button"
          className="btn btn-secondary btn-lg px-4 me-md-2"
          onClick={goBack}
        >
          Regresar
        </button>
        <Button type="like" />
        <Button type="dislike" />
        <Button type="delete" deleteFunction={handleDelete} />
      </div>
    </div>
  );
}
