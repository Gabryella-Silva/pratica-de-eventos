import { useState } from "react";

export default function InputName(){
    const [name, setName] = useState ("");

    return(
        <div>
            <input
            type="text"
            placeholder="Digite seu nome"
            value={name}
            onChange={(evento) => setName(evento.target.value)}
            />

            <p> Você digitou: {name} </p>
        </div>
    )
}