
import { useState } from "react";

type Job = {
  id: number;
  company: string;
  position: string;
  department: string;
  status: string;
};

const initialJobs: Job[] = [
  {
    id: 1,
    company: "FC Beispielstadt",
    position: "Mitarbeiter Sponsoring",
    department: "Partnerschaften",
    status: "Neu",
  },
  {
    id: 2,
    company: "Sportmarketing GmbH",
    position: "Junior Partnership Manager",
    department: "Marketing",
    status: "Prüfung",
  },
];

const navigation = [
  { name: "Übersicht", icon: "▦" },
  { name: "Stellensuche", icon: "⌕" },
  { name: "Bewerbungen", icon: "▤" },
  { name: "Vereine & Unternehmen", icon: "▥" },
  { name: "Kontakte", icon: "♧" },
  { name: "Career Office", icon: "◉" },
];

const teams = [
  {
    name: "Research Team",
    description: "Vereine, Unternehmen und Stellen recherchieren",
    icon: "⌕",
    status: "Bereit",
  },
  {
    name: "Partnership Desk",
    description: "Sponsoren und Geschäftskontakte untersuchen",
    icon: "♧",
    status: "Bereit",
  },
  {
    name: "Application Unit",
    description: "Bewerbungen vorbereiten und organisieren",
    icon: "▤",
    status: "Bereit",
  },
];

export default function App() {
  const [page, setPage] = useState("Übersicht");
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [showForm, setShowForm] = useState(false);
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");

  function addJob(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setJobs((current) => [
      ...current,
      {
        id: Date.now(),
        company,
        position,
        department: "Nicht zugeordnet",
        status: "Neu",
      },
    ]);

    setCompany("");
    setPosition("");
    setShowForm(false);
  }

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #080e1b; }
        button, input { font: inherit; }
        button { cursor: pointer; }
        .app {
          min-height: 100vh;
          display: flex;
          background: #080e1b;
          color: #f1f5f9;
          font-family: Arial, sans-serif;
        }
        .sidebar {
          width: 245px;
          flex-shrink: 0;
          padding: 26px 17px;
          background: #101a2b;
          border-right: 1px solid #25334a;
        }
        .brand { font-size: 23px; font-weight: 800; letter-spacing: 1px; }
        .brand span { color: #4b9cff; }
        .subtitle { color: #71839e; font-size: 10px; letter-spacing: 2px; margin: 8px 0 42px; }
        .nav-label { color: #71839e; font-size: 10px; letter-spacing: 1.5px; margin: 25px 10px 12px; }
        .nav-button {
          width: 100%; display: flex; align-items: center; gap: 12px;
          color: #a9b8ce; background: transparent; border: 0;
          border-radius: 9px; padding: 13px 12px; margin-bottom: 5px;
          text-align: left; font-size: 13px;
        }
        .nav-button.active { background: #1d4ed8; color: white; }
        .nav-button:hover { background: #1c2b43; }
        .nav-button.active:hover { background: #1d4ed8; }
        .nav-icon { width: 20px; font-size: 19px; text-align: center; }
        .main { flex: 1; min-width: 0; padding: 34px; }
        .topline { color: #60a5fa; font-size: 10px; letter-spacing: 2px; font-weight: bold; }
        h1 { font-size: 29px; margin: 12px 0 8px; }
        .intro { color: #8797ae; font-size: 13px; margin-bottom: 30px; }
        .stats { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 14px; margin-bottom: 23px; }
        .panel, .stat {
          background: #111d30; border: 1px solid #263650;
          border-radius: 13px;
        }
        .stat { padding: 19px; }
        .stat-label { color: #91a1b7; font-size: 12px; }
        .stat-number { font-size: 29px; font-weight: bold; margin-top: 12px; }
        .panel { padding: 22px; }
        .panel-heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px; }
        h2 { font-size: 17px; margin: 0; }
        .muted { color: #899bb3; font-size: 12px; }
        .primary {
          background: #2563eb; border: 0; border-radius: 8px;
          color: white; padding: 11px 15px; font-size: 12px;
        }
        .primary:hover { background: #1d4ed8; }
        .job {
          border-top: 1px solid #263650; padding: 17px 2px;
          display: flex; justify-content: space-between; align-items: center; gap: 12px;
        }
        .job-name { font-weight: bold; font-size: 13px; }
        .job-position { color: #91a1b7; font-size: 12px; margin-top: 6px; }
        .status { color: #60a5fa; font-size: 11px; }
        .team-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 14px; margin-top: 20px; }
        .team { background: #18263c; border: 1px solid #30415b; border-radius: 11px; padding: 19px; }
        .team-icon { font-size: 25px; color: #60a5fa; margin-bottom: 15px; }
        .team-name { font-size: 14px; font-weight: bold; }
        .team-description { color: #91a1b7; font-size: 12px; line-height: 1.6; margin-top: 9px; min-height: 40px; }
        .ready { color: #4ade80; font-size: 11px; margin-top: 17px; }
        .modal-backdrop {
          position: fixed; inset: 0; background: #000b;
          display: flex; align-items: center; justify-content: center; padding: 18px;
        }
        .modal { width: 100%; max-width: 420px; padding: 24px; background: #111d30; border: 1px solid #34445e; border-radius: 14px; }
        .modal h2 { margin-bottom: 20px; }
        .field { width: 100%; background: #0b1424; border: 1px solid #34445e; color: white; border-radius: 8px; padding: 13px; margin-bottom: 12px; font-size: 13px; }
        .cancel { background: transparent; border: 0; color: #91a1b7; width: 100%; padding: 12px; }
        .empty { color: #91a1b7; font-size: 13px; padding: 20px 0; }
        @media(max-width: 850px) {
          .sidebar { width: 190px; padding: 20px 10px; }
          .main { padding: 23px 17px; }
          .stats { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .team-grid { grid-template-columns: 1fr; }
        }
        @media(max-width: 560px) {
          .app { display: block; }
          .sidebar { width: 100%; padding: 16px; border-right: 0; border-bottom: 1px solid #25334a; }
          .subtitle { margin-bottom: 16px; }
          .nav-label { display: none; }
          .navigation { display: flex; overflow-x: auto; gap: 5px; }
          .nav-button { width: auto; flex-shrink: 0; padding: 10px; font-size: 11px; }
          .nav-icon { display: none; }
          .main { padding: 23px 15px; }
          h1 { font-size: 25px; }
          .panel { padding: 16px; }
          .panel-heading { align-items: flex-start; flex-direction: column; }
        }
      `}</style>

      <aside className="sidebar">
        <div className="brand">CAREER <span>HQ</span></div>
        <div className="subtitle">SPORT BUSINESS COMMAND</div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-button ${page === item.name ? "active" : ""}`}
              onClick={() => setPage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="nav-label">PERSONAL CAREER HQ</div>
        <p className="muted" style={{ padding: "0 10px", lineHeight: 1.6 }}>
          Deine zentrale Plattform für den Einstieg ins Sportbusiness.
        </p>
      </aside>

      <main className="main">
        <div className="topline">PERSONAL CAREER CONTROL CENTER</div>
        <h1>{page}</h1>
        <p className="intro">
          Alle Chancen, Kontakte und Bewerbungen an einem Ort.
        </p>

        {page === "Übersicht" && (
          <>
            <div className="stats">
              {[
                ["Gefundene Stellen", jobs.length],
                ["Bewerbungen", 0],
                ["Kontakte", 0],
                ["Aktive Aufgaben", 3],
              ].map(([label, value]) => (
                <div className="stat" key={label}>
                  <div className="stat-label">{label}</div>
                  <div className="stat-number">{value}</div>
                </div>
              ))}
            </div>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h2>Aktuelle Chancen</h2>
                  <p className="muted">Deine bisher erfassten Möglichkeiten</p>
                </div>
                <button className="primary" onClick={() => setShowForm(true)}>
                  + Stelle hinzufügen
                </button>
              </div>

              {jobs.length === 0 && (
                <p className="empty">Noch keine Stellen eingetragen.</p>
              )}

              {jobs.map((job) => (
                <div className="job" key={job.id}>
                  <div>
                    <div className="job-name">{job.company}</div>
                    <div className="job-position">{job.position} · {job.department}</div>
                  </div>
                  <div className="status">{job.status}</div>
                </div>
              ))}
            </section>
          </>
        )}

        {page === "Career Office" && (
          <section className="panel">
            <h2>Dein digitales Recherche-Büro</h2>
            <p className="muted">
              Die Teams übernehmen später unterschiedliche Aufgaben in deinem Career HQ.
            </p>
            <div className="team-grid">
              {teams.map((team) => (
                <div className="team" key={team.name}>
                  <div className="team-icon">{team.icon}</div>
                  <div className="team-name">{team.name}</div>
                  <div className="team-description">{team.description}</div>
                  <div className="ready">● {team.status}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {!["Übersicht", "Career Office"].includes(page) && (
          <section className="panel">
            <div className="team-icon">▤</div>
            <h2>{page} wird eingerichtet</h2>
            <p className="muted">
              Dieses Modul wird in den nächsten Entwicklungsschritten ausgebaut.
            </p>
          </section>
        )}
      </main>

      {showForm && (
        <div className="modal-backdrop">
          <form className="modal" onSubmit={addJob}>
            <h2>Neue Stelle hinzufügen</h2>
            <input
              className="field"
              required
              placeholder="Verein oder Unternehmen"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
            />
            <input
              className="field"
              required
              placeholder="Position"
              value={position}
              onChange={(event) => setPosition(event.target.value)}
            />
            <button className="primary" style={{ width: "100%" }}>
              Stelle speichern
            </button>
            <button
              type="button"
              className="cancel"
              onClick={() => setShowForm(false)}
            >
              Abbrechen
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
