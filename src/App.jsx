import { useState } from 'react'

function App() {
  // 1. Az NB1 adatbázis mintája (Csapatok táblája)
  const [csapatok, setCsapatok] = useState([
    { id: 1, nev: "Ferencváros", varos: "Budapest", alapitva: 1899 },
    { id: 2, nev: "Puskás Akadémia", varos: "Felcsút", alapitva: 2005 },
    { id: 3, nev: "Debreceni VSC", varos: "Debrecen", alapitva: 1902 }
  ]);

  // 2. Input mezők állapota az új csapathoz
  const [ujNev, setUjNev] = useState("");
  const [ujVaros, setUjVaros] = useState("");

  // CREATE: Új csapat hozzáadása
  const hozzaadas = () => {
    if (ujNev === "" || ujVaros === "") return;
    const ujCsapat = {
      id: Date.now(),
      nev: ujNev,
      varos: ujVaros,
      alapitva: 2024
    };
    setCsapatok([...csapatok, ujCsapat]);
    setUjNev(""); // Mezők ürítése
    setUjVaros("");
  };

  // DELETE: Csapat törlése
  const torles = (id) => {
    setCsapatok(csapatok.filter(csapat => csapat.id !== id));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>NB1 Csapatok Kezelése (React CRUD)</h1>
      
      {/* Űrlap az új adatokhoz */}
      <div style={{ marginBottom: "20px", background: "#f0f0f0", padding: "15px" }}>
        <h3>Új csapat felvétele</h3>
        <input 
          placeholder="Csapat neve" 
          value={ujNev} 
          onChange={(e) => setUjNev(e.target.value)} 
        />
        <input 
          placeholder="Város" 
          value={ujVaros} 
          onChange={(e) => setUjVaros(e.target.value)} 
        />
        <button onClick={hozzaadas}>Hozzáadás</button>
      </div>

      {/* READ: Adatok megjelenítése táblázatban */}
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#eee" }}>
            <th>Név</th>
            <th>Város</th>
            <th>Alapítva</th>
            <th>Műveletek</th>
          </tr>
        </thead>
        <tbody>
          {csapatok.map(csapat => (
            <tr key={csapat.id}>
              <td>{csapat.nev}</td>
              <td>{csapat.varos}</td>
              <td>{csapat.alapitva}</td>
              <td>
                <button onClick={() => torles(csapat.id)} style={{ color: "red" }}>Törlés</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App