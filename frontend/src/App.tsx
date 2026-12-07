import React from "react";
import { useState } from "react";

interface Jogo {
  id: number;
  nome: string;
  categoria: string;
  preco: number;
}

function App() {
  const [jogos, setJogos] = useState<Jogo[]>([]);

  async function buscarJogos() {
      const resposta = await fetch("http://localhost:3000/jogos");

      const dados = await resposta.json();

      setJogos( dados );
    
  }


  return(
      <>
          <div className="container">
              <h1> Games API </h1>
              <button onClick={ buscarJogos }>
                CarregarJogos
              </button> 
              <div className="lista">
                  {
                    jogos.map( jogo => (
                      <div className="card" key={ jogo.id }>
                          <h2>{ jogo.nome }</h2>
                          <p>{ jogo.categoria }</p>
                          <p> R$ { jogo.preco }</p>
                      </div>
                    ))
                  }
              </div>
          </div>
      </>
  );
}

export default App;
