import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="notfound">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <Link to="/">
        <button className="small-btn">Back To Home</button>
      </Link>
    </div>
  );
}

export default NotFound;
