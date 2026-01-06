import "./Users.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, deleteUser } from "../redux/Slice";

function Users() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.users);

  useEffect(() => {
    if (list.length === 0) {
      dispatch(fetchUsers());
    }
  }, [dispatch, list.length]);

  if (loading) return <h3 style={{ textAlign: "center" }}>Loading...</h3>;

  return (
    <div className="users-page">
      <h2>User List</h2>

      {list.map((user) => (
        <div className="user-card" key={user.id}>
          <div className="user-info">
            <p><strong>{user.name}</strong></p>
            <p>{user.email}</p>
          </div>

          <button onClick={() => dispatch(deleteUser(user.id))}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Users;
