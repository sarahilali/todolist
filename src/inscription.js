import React, { useState } from "react";

function Inscription() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [description, setDescription] = useState("Écrivez ici...");

  const [evenement, setEvenement] = useState("");
  const [participation, setParticipation] = useState("");
  const [interets, setInterets] = useState([]);

  function handleInterets(e) {
    const value = e.target.value;
    if (interets.includes(value)) {
      setInterets(interets.filter((i) => i !== value));
    } else {
      setInterets([...interets, value]);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("===== INSCRIPTION =====");
    console.log("Nom:", nom);
    console.log("Prénom:", prenom);
    console.log("Email:", email);
    console.log("Mot de passe:", password);
    console.log("Description:", description);
    console.log("Événement:", evenement);
    console.log("Participation:", participation);
    console.log("Intérêts:", interets);
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        width: "90%",
        maxWidth: "450px",
        margin: "50px auto",
        padding: "25px",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        borderRadius: "12px",
        backgroundColor: "#f5f5f5",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#333" }}>
        Inscription à un événement
      </h2>

      {/* Inputs texte */}
      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        style={inputStyle}
      />
      <input
        type="text"
        placeholder="Prénom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
        style={inputStyle}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />
      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />

      {/* Textarea */}
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        onFocus={() => setDescription("")}
        style={{
          ...inputStyle,
          minHeight: "80px",
          resize: "vertical",
        }}
      />

      {/* Select */}
      <select
        value={evenement}
        onChange={(e) => setEvenement(e.target.value)}
        style={inputStyle}
      >
        <option value="">Choisir un événement</option>
        <option value="Conférence React">Conférence React</option>
        <option value="Atelier AI">Atelier AI</option>
        <option value="Séminaire Marketing">Séminaire Marketing</option>
        <option value="Webinaire Design">Webinaire Design</option>
      </select>

      {/* Radio buttons */}
      <div style={{ display: "flex", gap: "20px", marginTop: "5px" }}>
        <label style={labelStyle}>
          <input
            type="radio"
            value="Présentiel"
            checked={participation === "Présentiel"}
            onChange={(e) => setParticipation(e.target.value)}
            style={{ marginRight: "5px" }}
          />
          Présentiel
        </label>
        <label style={labelStyle}>
          <input
            type="radio"
            value="En ligne"
            checked={participation === "En ligne"}
            onChange={(e) => setParticipation(e.target.value)}
            style={{ marginRight: "5px" }}
          />
          En ligne
        </label>
      </div>

      {/* Checkboxes */}
      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        {["Réseautage", "Ateliers pratiques", "Conférences", "Cours en ligne"].map(
          (item) => (
            <label key={item} style={labelStyle}>
              <input
                type="checkbox"
                value={item}
                onChange={handleInterets}
                style={{ marginRight: "5px" }}
              />
              {item}
            </label>
          )
        )}
      </div>

      {/* Submit button */}
      <button
        type="submit"
        style={{
          padding: "12px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#007bff",
          color: "#fff",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "0.3s",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
      >
        S'inscrire
      </button>
    </form>
  );
}

// Styles réutilisables
const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "14px",
  transition: "border-color 0.3s",
  outline: "none",
};
const labelStyle = { cursor: "pointer", fontSize: "14px", color: "#333" };

export default Inscription;
