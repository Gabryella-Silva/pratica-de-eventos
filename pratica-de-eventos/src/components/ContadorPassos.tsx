import { useState } from "react";

export default function ContadorPassos(){
    const[passos, setPassos] = useState(0);

    function somar(){
        setPassos(passos + 5);
    }

    return(
        <div>
            <h3> Passos: {passos}</h3>
            <button onClick={somar}> Clique aqui </button>
        </div>
    )
}