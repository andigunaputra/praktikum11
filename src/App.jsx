// import Header from "./Header";
// import Footer from "./Footer";
// import Profil from "./Profile"
// import { useState } from "react";

// function app(){
//   return(
//     <div>
//       <Header />
//       <Profil name="Andi" role="backend devoloper"/>
//       <Footer />
//     </div>
//   );
// }

// export default app;


// import { useState } from "react";

// function app() {
//   const [count, setCount] = useState(0);
//   const [name, setName] = useState("");

//   return (
//     <div>
//       <p>Nilai count: {count}</p>
//       <button onClick={() => setCount(count + 1 )}>tambah</button>
//        <input 
//          type="text"
//          value={name}
//          onChange={(e) => setName(e.target.value)}
//         />

//         <p>Nama: {name}</p>

//     </div>
//   );
// }

// export default app;

// import { useState } from "react";

// function App(){
//   const [items, setItems] = useState([
//     "Belajar React",
//     "Mengerjakan Praktikum",
//     "Review Materi"
//   ]);

//   const [showList, setShowList] = useState(true);

//   return(
//     <div>
//       <h3>Daftar Aktifitas</h3>
//       {showList && (
//         <ul>
//           {items.map((item, index) => (
//             <li key={index}>{item}</li>
//           ))}
//         </ul>
//       )}

//       <button onClick={() => setShowList(!showList)}>
//         {showList ? "sembunyikan" : "tampilkan"}
//       </button>
//     </div>
//   );
// }

// export default App;



import { useState } from "react";
import ActivityList from "./ActivityList";

function App() {
  const [activities, setActivities] = useState([
    "Mengerjakan Tugas React",
    "Belajar JavaScript",
  ]);

  const [newActivity, setNewActivity] = useState("");

  // Menambah aktivitas
  const addActivity = () => {
    if (newActivity.trim() !== "") {
      setActivities([...activities, newActivity]);
      setNewActivity("");
    }
  };

  // Menghapus aktivitas
  const deleteActivity = (index) => {
    const updatedActivities = activities.filter((_, i) => i !== index);
    setActivities(updatedActivities);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Daftar Aktivitas Mahasiswa</h1>

      {/* Input aktivitas */}
      <input
        type="text"
        placeholder="Masukkan aktivitas"
        value={newActivity}
        onChange={(e) => setNewActivity(e.target.value)}
      />

      <button onClick={addActivity} style={{ marginLeft: "10px" }}>
        Tambah
      </button>

      <hr />

      {/* Conditional Rendering */}
      {activities.length === 0 ? (
        <p>Belum ada aktivitas</p>
      ) : (
        <ActivityList
          activities={activities}
          deleteActivity={deleteActivity}
        />
      )}
    </div>
  );
}

export default App; 