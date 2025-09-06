import React from "react";


export default function Resultado({resultado}) {

    return(
    <div>
      {resultado !== 0 && 
      <p>Resultado: {resultado.toFixed(2)}</p>
    }
    </div>
  )    
}