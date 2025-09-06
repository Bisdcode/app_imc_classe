import React from "react";

export default function Calculo({
    peso,
    altura,
    setResultado,
}){

    const calc=()=>{
    setResultado(peso/(altura * altura))
  }

  return (
    <div>
      <button onClick={calc}>Calcular</button>
    </div>
  )
}