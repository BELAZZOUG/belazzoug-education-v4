
"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function InscriptionPage() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    date_naissance: "",
    telephone: "",
    email: "",
    adresse: "",
    formation: "",
    niveau: "",
    mode_cours: "",
    disponibilite: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const { error } = await supabase
      .from("inscriptions")
      .insert([form]);

    setLoading(false);

    if (error) {
      setStatus("Erreur : " + error.message);
      return;
    }

    setStatus("Votre préinscription a été envoyée avec succès !");
    setForm({
      nom: "",
      prenom: "",
      date_naissance: "",
      telephone: "",
      email: "",
      adresse: "",
      formation: "",
      niveau: "",
      mode_cours: "",
      disponibilite: "",
      message: "",
    });
  }

  const inputStyle = {
    width: "100%",
    padding: "13px",
    border: "1px solid #ddd",
    borderRadius: "7px",
    marginTop: "7px",
    marginBottom: "16px",
    fontSize: "15px",
  };

  return (
    <main style={{
      background: "#f8f6f0",
      minHeight: "100vh",
      padding: "45px 15px"
    }}>
      <div style={{
        maxWidth: "720px",
        margin: "auto",
        background: "white",
        padding: "35px",
        borderRadius: "14px"
      }}>
        <h1 style={{ color: "#123d32", marginBottom: "10px" }}>
          École Belazzoug
        </h1>

        <h2 style={{ marginBottom: "12px" }}>
          Inscription en ligne
        </h2>

        <p style={{ color: "#666", marginBottom: "25px" }}>
          Remplissez le formulaire pour effectuer votre préinscription.
          Notre équipe vous contactera.
        </p>

        <form onSubmit={submit}>
          <label>Nom *</label>
          <input name="nom" value={form.nom} onChange={update}
            required style={inputStyle} />

          <label>Prénom *</label>
          <input name="prenom" value={form.prenom} onChange={update}
            required style={inputStyle} />

          <label>Date de naissance</label>
          <input type="date" name="date_naissance"
            value={form.date_naissance} onChange={update}
            style={inputStyle} />

          <label>Téléphone / WhatsApp *</label>
          <input name="telephone" value={form.telephone}
            onChange={update} required style={inputStyle} />

          <label>Adresse e-mail</label>
          <input type="email" name="email" value={form.email}
            onChange={update} style={inputStyle} />

          <label>Adresse</label>
          <input name="adresse" value={form.adresse}
            onChange={update} style={inputStyle} />

          <label>Formation souhaitée *</label>
          <select name="formation" value={form.formation}
            onChange={update} required style={inputStyle}>
            <option value="">Choisir une formation</option>
            <option>Français</option>
            <option>Anglais</option>
            <option>Allemand</option>
            <option>Russe</option>
            <option>Italien</option>
            <option>TCF Canada / France / DAP</option>
            <option>IELTS</option>
            <option>Goethe</option>
            <option>AutoCAD</option>
            <option>SolidWorks</option>
            <option>MATLAB / Simulink</option>
            <option>Informatique et programmation</option>
            <option>Soutien scolaire</option>
            <option>Études à l'étranger</option>
            <option>Autre</option>
          </select>

          <label>Niveau actuel</label>
          <select name="niveau" value={form.niveau}
            onChange={update} style={inputStyle}>
            <option value="">Choisir votre niveau</option>
            <option>Débutant</option>
            <option>A1</option>
            <option>A2</option>
            <option>B1</option>
            <option>B2</option>
            <option>C1</option>
            <option>Avancé</option>
            <option>Je ne sais pas</option>
          </select>

          <label>Mode de formation</label>
          <select name="mode_cours" value={form.mode_cours}
            onChange={update} style={inputStyle}>
            <option value="">Choisir</option>
            <option>Présentiel</option>
            <option>En ligne</option>
            <option>Individuel</option>
          </select>

          <label>Disponibilité</label>
          <input name="disponibilite" value={form.disponibilite}
            onChange={update} placeholder="Ex : matin, après-midi..."
            style={inputStyle} />

          <label>Message complémentaire</label>
          <textarea name="message" value={form.message}
            onChange={update} rows="4" style={inputStyle} />

          <button disabled={loading} type="submit" style={{
            width: "100%",
            background: "#123d32",
            color: "white",
            padding: "16px",
            border: "none",
            borderRadius: "7px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer"
          }}>
            {loading ? "Envoi en cours..." : "Envoyer ma préinscription"}
          </button>

          {status && (
            <p role="status" style={{ marginTop: "18px" }}>
              {status}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
