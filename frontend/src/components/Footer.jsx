export default function Footer() {
  return (
    <footer className="py-3 text-center bg-layout text-light">
      <div className="mb-2">
        <a href="#" className="text-decoration-none mx-2">
          <i className="bi bi-instagram"></i>
        </a>
        <a href="#" className="text-decoration-none mx-2">
          <i className="bi bi-facebook"></i>
        </a>
        <a href="#" className="text-decoration-none mx-2">
          <i className="bi bi-twitter-x"></i>
        </a>
        <a href="#" className="text-decoration-none mx-2">
          <i className="bi bi-discord"></i>
        </a>
      </div>

      <div>
        <a href="#">Chi siamo</a>
        <a href="#">Termini e condizioni</a>
        <a href="#">Informativa sulla privacy</a>
        <a href="#">FAQ</a>
      </div>
      <hr className="border-light w-75 mx-auto my-3" />
      <small>© 2025 - Tutti i diritti riservati</small>
    </footer>
  );
}
