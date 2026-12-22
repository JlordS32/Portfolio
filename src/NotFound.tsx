import { Link } from "react-router-dom";

const NotFound = () => (
   <main className="lost">
      <h1>This page doesn't exist.</h1>
      <Link className="button" to="/">
         Go to the home page
      </Link>
   </main>
);

export default NotFound;
