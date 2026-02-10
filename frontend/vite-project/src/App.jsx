import "./App.css";

export default function App() {
  return (
    <div className="container">
      <nav className="nav">
        <h1>Blogify</h1>
        <button>Get Started</button>
      </nav>

      <section className="hero">
        <h2>Write. Share. Inspire.</h2>
        <p>A modern blogging platform for creators.</p>
        <button className="cta">Start Blogging</button>
      </section>

      <section className="features">
        <div className="card">✍️ Markdown Editor</div>
        <div className="card">🚀 Fast Performance</div>
        <div className="card">🔐 Secure</div>
      </section>

      <footer className="footer">
        © 2026 Blogify
      </footer>
    </div>
  );
}


