import './App.css';
import React, {useState} from 'react';
import TabelaIMC from './components/TabelaIMC';
import Input from './components/Input';
import Calculo from './components/Calculo';
import Resultado from './components/Resultado';


function App() {

  const [peso, setPeso]=useState(0)
  const [altura, setAltura]=useState(0)
  const [resultado, setResultado]=useState(0)

  return (
    <div className="App">
      <div className='App-header'>
      <TabelaIMC/>
      <br />
      <Input type="text" value={peso} setValue={setPeso} label="Peso:"/>
      <br />
      <Input type="text" value={altura} setValue={setAltura} label="Altura:"/>
      <br />
      <Calculo peso={peso} altura={altura} setResultado={setResultado}/>
      <Resultado resultado={resultado}/>
      </div>
    </div>
  );
}

export default App;
