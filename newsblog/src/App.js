import React, { useState } from 'react';
import './App.css';
import { news } from './utils/news';
import Article from './componentes/Article';
import NewsDetails from './componentes/NewsDetails';
import SortButtons from './componentes/SortButtons.jsx';

function App() {
  const [newsFeed, setNewsFeed] = useState(news);
  const [newsDetail, setNewsDetail] = useState(-1);
  const [isAscAlpha, setIsAscAlpha] = useState(true); // Estado para ordenar alfabéticamente

  // Función para eliminar una noticia
  const deleteClick = (index) => {
    setNewsFeed(newsFeed.filter((_, i) => i !== index));
  };

  // Función para mostrar detalles de una noticia
  const showNewsDetail = (index) => {
    setNewsDetail(index);
  };

  // Función para ordenar alfabéticamente
  const alphaSort = () => {
    const newArray = [...newsFeed].sort((a, b) => {
      if (isAscAlpha) {
        return a.titulo.localeCompare(b.titulo);
      } else {
        return b.titulo.localeCompare(a.titulo);
      }
    });
    setNewsFeed(newArray);
    setIsAscAlpha(!isAscAlpha); // Alternar el orden
  };

  // Función para volver a la vista de lista
  const goBack = () => {
    setNewsDetail(-1);
  };

  // Contenido basado en el estado de detalles de noticias
  const content = newsDetail < 0 ? (
    <>
      <div className="container">
        <SortButtons
          isAscAlpha={isAscAlpha}
          alphaSort={alphaSort}
        />
        {newsFeed.map((elemento, indice) => (
          <Article
            key={indice}
            articulo={elemento}
            deleteFunction={() => deleteClick(indice)}
            showDetail={() => showNewsDetail(indice)}
            indice={indice}
          />
        ))}
      </div>
    </>
  ) : (
    <NewsDetails
      indice={newsDetail}
      newsFeed={newsFeed}
      goBack={goBack}
      eliminarNoticia={() => deleteClick(newsDetail)}
    />
  );

  return <>{content}</>;
}

export default App;
