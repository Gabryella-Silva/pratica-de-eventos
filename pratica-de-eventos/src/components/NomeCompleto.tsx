import { useState } from "react";

export default function NomeCompleto(){
    const[nome, setNome] = useState ("");
    const [sobrenome, setSobrenome] = useState ("");

    return(
        <div>
            <h2> Nome Completo</h2>
            <input type="text" 
            placeholder="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
             />

        <input type="text" 
            placeholder="sobrenome"
            value={sobrenome}
            onChange={(e) => setSobrenome(e.target.value)}
            />
            
            <p> Nome completo : {nome} {sobrenome} </p>
        </div>
    )
}