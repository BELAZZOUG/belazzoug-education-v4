
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data } = supabase.auth.onAuthStateChange(
      (_event, newSession) => setSession(newSession)
    );

    return () => data.subscription.unsubscribe();
  }, []);

  async function login(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) setError(error.message);
    setLoading(false);
  }

  async function loadStudents() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("inscriptions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) setError(error.message);
    else setStudents(data || []);

    setLoading(false);
  }

  async function logout() {
    await supabase.auth.signOut();
    setStudents([]);
  }

  useEffect(() => {
    if (session) loadStudents();
  }, [session]);

  const filtered = students.filter((s) =>
    `${s.nom} ${s.prenom} ${s.telephone} ${s.formation}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (!session) {
    return (
      <main style={styles.page}>
        <div style={styles.login}>
          <h1>École Belazzoug</h1>
          <h2>Administration</h2>
          <p>Connexion réservée au directeur</p>

          <form onSubmit={login}>
            <input
              style={styles.input}
              type="email"
              placeholder="Adresse e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              style={styles.input}
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button style={styles.button} disabled={loading}>
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>

          {error && <p style={styles.error}>{error}</p>}
        </div>
      </main>
    );
  }

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1>École Belazzoug</h1>
          <p>Tableau de bord administrateur</p>
        </div>
        <button style={styles.logout} onClick={logout}>
          Déconnexion
        </button>
      </header>

      <section style={styles.card}>
        <h2>Inscriptions</h2>
        <h1>{students.length}</h1>
        <p>Total des préinscriptions</p>

        <input
          style={styles.input}
          placeholder="Rechercher un étudiant..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button style={styles.button} onClick={loadStudents}>
          Actualiser
        </button>
      </section>

      {error && <p style={styles.error}>{error}</p>}

      <section style={styles.list}>
        <h2>Liste des étudiants</h2>

        {filtered.map((s) => (
          <article key={s.id} style={styles.student}>
            <h3>{s.nom} {s.prenom}</h3>
            <p>📞 {s.telephone}</p>
            <p>✉️ {s.email || "Non renseigné"}</p>
            <p>Formation : {s.formation}</p>
            <p>Niveau : {s.niveau || "Non renseigné"}</p>
            <p>Mode : {s.mode_cours || "Non renseigné"}</p>
            <p>Statut : {s.statut || "Nouveau"}</p>
            <small>
              {s.created_at
                ? new Date(s.created_at).toLocaleString("fr-FR")
                : ""}
            </small>
          </article>
        ))}

        {filtered.length === 0 && <p>Aucune inscription trouvée.</p>}
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f5ef",
    padding: "30px 16px",
    fontFamily: "Arial, sans-serif",
    color: "#173d32",
  },
  login: {
    maxWidth: "430px",
    margin: "70px auto",
    background: "white",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 5px 25px #0001",
  },
  header: {
    maxWidth: "1100px",
    margin: "auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  },
  card: {
    maxWidth: "1100px",
    margin: "30px auto",
    padding: "25px",
    background: "white",
    borderRadius: "14px",
  },
  list: {
    maxWidth: "1100px",
    margin: "auto",
  },
  student: {
    background: "white",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "12px",
    border: "1px solid #e5e5df",
  },
  input: {
    width: "100%",
    padding: "13px",
    margin: "10px 0",
    border: "1px solid #ddd",
    borderRadius: "7px",
    boxSizing: "border-box",
  },
  button: {
    background: "#174c3b",
    color: "white",
    border: "none",
    padding: "13px 20px",
    borderRadius: "7px",
    cursor: "pointer",
    width: "100%",
  },
  logout: {
    background: "#9b3939",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "7px",
    cursor: "pointer",
  },
  error: {
    color: "#b42318",
    marginTop: "15px",
  },
};
