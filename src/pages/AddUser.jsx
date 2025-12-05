import React, { useState } from "react";
import axios from "axios";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("https://jsonplaceholder.typicode.com/users", {
        name: name,
        email: email,
      })
      .then((response) => {
        setMessage(response.data); // stocker réponse API

        // BONUS : reset formulaire
        setName("");
        setEmail("");
      })
      .catch((error) => {
        console.log("Erreur :", error);
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Ajouter un utilisateur</h2>

      <form onSubmit={handleSubmit} style={{ maxWidth: "300px" }}>
        <div className="mb-3">
          <label>Nom :</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Email :</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary" type="submit">
          Ajouter
        </button>
      </form>

      {message && (
        <div className="alert alert-success mt-4">
          <h5>Utilisateur ajouté !</h5>
          <p><strong>Nom :</strong> {message.name}</p>
          <p><strong>Email :</strong> {message.email}</p>
          <p><strong>ID généré :</strong> {message.id}</p>
        </div>
      )}
    </div>
  );
}

export default AddUser;