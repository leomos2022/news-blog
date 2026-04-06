import React from 'react';
import Button from '../ui/Button';
import Imagen from '../ui/Imagen';
import Titulo from '../ui/Titulo';
import Descripcion from '../ui/Descripcion';
import NewsDetails from './NewsDetails'; // Asegúrate de que la ruta sea correcta

export default function Article({ articulo, deleteFunction, showDetail, indice }) {
  return (
    <div className="container col-xxl-8 px-4 py-5">
      <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
        <Imagen urlImagen={articulo.urlImagen} />
        <div className="col-lg-6">
          <Titulo titulo={articulo.titulo} />
          <Descripcion descripcion={articulo.descripcion} />
          <div className="d-grid gap-2 d-md-flex justify-content-md-start">
            <button
              type="button"
              className="btn btn-primary btn-lg px-4 me-md-2"
              onClick={() => showDetail(indice)}
            >
              {articulo.textoBoton}
            </button>
            <Button type="like" />
            <Button type="dislike" />
            <Button type="delete" deleteFunction={deleteFunction} />
          </div>
        </div>
      </div>
    </div>
  );
}
