export function Footer() {
  return (
    <footer className="footer">
      <p>Prototype de travail. Contenus et visuels factices.</p>
      <form method="post" action="/api/logout">
        <button type="submit" className="link-button">Se déconnecter</button>
      </form>
    </footer>
  );
}
