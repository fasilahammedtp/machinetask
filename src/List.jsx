import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "./AuthContext";

function List(){
  const { blogs } = useContext(AuthContext);

  return (
    <div>
      <h2>All Blogs</h2>
      {blogs.map(x => (
        <div key={x.id}>
          <Link to={`/view/${x.id}`}>{x.title}</Link>
          <br /><br />
        </div>
      ))}
    </div>
  );
}

export default List;
