import React, { useEffect, useState } from "react";
import axios from "axios";

function Supprime() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");

  // 1️⃣ Récupérer les utilisateurs
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.log("Erreur:", error);
      });
  }, []);

  // 2️⃣ Fonction pour supprimer un utilisateur
  const deleteUser = (id) => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
        // 3️⃣ Supprimer localement
        setUsers(users.filter((user) => user.id !== id));

        // BONUS : message
        setMessage(`Utilisateur avec ID ${id} supprimé !`);

        // message disparaît après 3 secondes
        setTimeout(() => setMessage(""), 3000);
      })
      .catch((error) => console.log(error));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gestion des utilisateurs</h2>

      {message && (
        <div className="alert alert-success">{message}</div>
      )}

      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: "10px" }}>
            <strong>{user.name}</strong> — {user.email}
            <button
              className="btn btn-danger btn-sm ms-3"
              onClick={() => deleteUser(user.id)}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}





export default Supprime;
