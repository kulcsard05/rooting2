import React, { useState } from 'react';

const Post = () => {
    const [name, setName] = useState(''); // 1. Inicializáljuk az állapotot, hogy tároljuk a beviteli mező értékét

    const handlePost = async () => {
        const postData = {
            name: name, // 2. Előkészítjük az adatokat, amelyeket a POST kérésben küldünk
        };

        try {
            const response = await fetch('https://pizza.sulla.hu/pizza', {
                method: 'POST', // 3. Meghatározzuk a HTTP metódust POST-ra
                headers: {
                    'Content-Type': 'application/json', // 4. Beállítjuk a tartalom típusát JSON-ra
                },
                body: JSON.stringify(postData), // 5. Az adatobjektumot JSON szöveggé alakítjuk
            });

            if (!response.ok) {
                throw new Error('Sikertelen adatküldés'); // 6. Kezeljük a HTTP hibákat, ha a válasz nem OK
            }

            const result = await response.json(); // 7. Feldolgozzuk a szerver válaszát JSON formátumban
            console.log('Sikeres küldés:', result); // 8. Kiírjuk a sikeres eredményt a konzolra
        } catch (error) {
            console.error('Hiba az adatküldés során:', error); // 9. Kiírjuk a fetch során fellépő hibákat
        }
    };

    return (
        <div className="post">
            <input
                type="text" // 10. Megjelenítünk egy beviteli mezőt, ahová a felhasználó beírhatja a nevét
                placeholder="Írd be a neved"
                value={name} // 11. Az input értékét az állapothoz kötjük
                onChange={(e) => setName(e.target.value)} // 12. Frissítjük az állapotot, amikor az input értéke változik
            />
            <button onClick={handlePost}>Küldés</button> {/* 13. Megjelenítünk egy gombot, amely elindítja a POST kérést */}
        </div>
    );
};

export default Post;