import React, { useEffect, useState } from "react";
import axios from "axios";

function Put() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");

  const [editUserId, setEditUserId] = useState(null); // ID de l’utilisateur en modification

  // 1. GET : récupérer la liste
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, []);

  // 4. HANDLE SUBMIT POUR PUT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!editUserId) {
      alert("Veuillez choisir un utilisateur à modifier !");
      return;
    }

    const updatedData = {
      name: name,
      email: email,
      address: {
        city: city,
      },
    };

    await axios.put(
      `https://jsonplaceholder.typicode.com/users/${editUserId}`,
      updatedData
    );

    alert("Utilisateur mis à jour avec succès ✔");

    // 6. Mise à jour locale dans le tableau
    setUsers((prev) =>
      prev.map((u) =>
        u.id === editUserId
          ? { ...u, name, email, address: { ...u.address, city } }
          : u
      )
    );

    // Bonus : reset form
    setEditUserId(null);
    setName("");
    setEmail("");
    setCity("");
  };

  // 3. Quand on clique "Modifier"
  const handleEdit = (user) => {
    setEditUserId(user.id);
    setName(user.name);
    setEmail(user.email);
    setCity(user.address?.city || "");
  };

  return (
    <div className="container mt-4">
      <h2>Modifier un utilisateur</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          className="form-control mb-2"
          type="text"
          placeholder="Nom..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-2"
          type="email"
          placeholder="Email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control mb-2"
          type="text"
          placeholder="Ville..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button className="btn btn-primary" type="submit">
          Mettre à jour
        </button>
      </form>

      <hr />

      {/* LISTE DES USERS */}
      <h3>Liste des utilisateurs</h3>
      <ul className="list-group">
        {users.map((u) => (
          <li key={u.id} className="list-group-item d-flex justify-content-between">
            <span>
              <strong>{u.name}</strong> — {u.email} — {u.address?.city}
            </span>

            <button
              className="btn btn-warning"
              onClick={() => handleEdit(u)}
            >
              Modifier
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Put;
