import React from 'react';

export default function Titulo({ titulo, category }) {
    let customClass;

    if(category === "tech") {
        customClass= "text-danger";

    }else {
        customClass= "text-primary";
    }


  return (
<h1 className={customClass}>{titulo}</h1>
  );
}

