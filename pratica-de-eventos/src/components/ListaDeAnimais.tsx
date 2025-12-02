import { useState } from "react";

export default function ListaDeAnimais(){
    const[animais, setAnimais] = useState(["Cachorro", "Peixe", "Gato"]);

    function adicionarAnimais(){
        setAnimais([...animais, "Novo animal", "Tartaruga", "Leão"]);      
    }

    return(
        <div>
            <ol>
                {animais.map((animal, index) => (
                    <li key={index} > {animal}  </li>
                ))}
            </ol>
            <button onClick={adicionarAnimais}> Adicionar Animal </button>
        </div>
    )

}