import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <nav className="navbar navbar-expand navbar-light bg-light mb-3 px-3">
        <Link to="/" className="navbar-brand">
          ENEM Math
        </Link>
        <ul className="navbar-nav">
          <li className="nav-item">
            <Link to="/topics" className="nav-link">
              Tópicos
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/practice" className="nav-link">
              Prática
            </Link>
          </li>
        </ul>
      </nav>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
