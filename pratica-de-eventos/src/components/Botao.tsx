import { useState } from "react";

export default function BotaoClicavel(){
    const[contador, setContador] = useState (0);

    function aumentar(){
        setContador(contador + 1);
    }

    return(
        <div>
        <p>Clique: {contador} </p>
        <button onClick={aumentar}> Aumentar </button>
        </div>
    )
}