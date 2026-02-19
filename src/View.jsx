import { useParams,Link} from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

function View() {
  const { id } = useParams();
  const { blogs } = useContext(AuthContext);

  const blog = blogs.find(b =>b.id === Number(id));
  if (!blog) return <h3>Not Found</h3>;

  return (
    <div>
      <h2>{blog.title}</h2>
      <p>{blog.desc}</p>
      <br />
      <Link to="/list">back</Link>
    </div>
  );
}

export default View;
