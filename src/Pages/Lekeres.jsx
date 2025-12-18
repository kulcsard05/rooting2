import React from "react";
import { useState } from "react";


const ListaKomponens = ({ elem }) => {
    if (!elem || elem.length === 0) {
        return <p>Nincs megjeleníthető adat.</p>;
    }

    return (
        <ul>
            {elem.map((item) => (
                // A React-nek stabil, egyedi kulcs kell: használjuk az elem saját id-ját, ne az indexet.
                <li key={item.id}>
                    <strong>ID:</strong> {item.id} <br />
                    <strong>Név:</strong> {item.name}
                </li>
            ))}
        </ul>
    );
};

export const Lekeres = () => {
    // Állapot: 'adat' a listához (id+name), 'inputId' az ID mezőhöz.
    const [adat, setAdat] = useState([]);
    const [inputId, setInputId] = useState("");

    // Minden elem lekérése (tömb): csak az id és name kerül eltárolásra.
    const fetchOsszes = () => {
        fetch("https://pizza.sulla.hu/pizza").then((res) => res.json()).then((tomb) => setAdat(tomb.map(({id,name}) =>({id,name}))))
    };

    // Egy elem lekérése ID alapján: ha nincs értelmes ID, nem hívjuk meg az API-t.
        const fetchIdAlapjan = () => {
        fetch(`https://pizza.sulla.hu/pizza/${inputId}`).then((res) => res.json()).then((obj) => setAdat(obj? [{id: obj.id, name : obj.name}] : []))
    };


    return (
        <>
            {/* Egyszerű UI: két gomb (összes/ID szerint) és egy input az ID-hez */}
            <div className="container">
                <div className="row m-5 p-5 border" style={{ gap: 12 }}>
                    {/* Összes adat lekérése */}
                    <button onClick={fetchOsszes} className="btn btn-primary">Összes adat lekérése</button>

                    {/* ID megadása és lekérés gombbal */}
                    <input
                        type="number"
                        value={inputId}
                        onChange={(e) => setInputId(e.target.value)} // input állapot frissítése gépeléskor
                        placeholder="Add meg az ID-t"
                        className="form-control"
                        style={{ maxWidth: 200 }}
                    />
                    <button onClick={fetchIdAlapjan} className="btn btn-secondary">Lekérés ID alapján</button>

                    {/* Eredmények listázása */}
                    <div style={{ marginTop: 16, width: '100%' }}>
                        <ListaKomponens elem={adat} />
                    </div>
                </div>
            </div>
        </>
    );
};
