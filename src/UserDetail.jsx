import { Link, useNavigate, useParams } from "react-router-dom";
import { useUsers } from "./UsersContext";

function UserDetail() {
    const { id } = useParams();
    const { getUser, deleteUser } = useUsers();
    const navigate = useNavigate();
    const user = getUser(id);

    if (!user) {
        return (
            <div className="page">
                <h2>User not found</h2>
                <Link className="btn-primary" to="/users">Back to Users</Link>
            </div>
        );
    }

    return (
        <div className="page">
            <h2>{user.name}</h2>
            <div className="user-detail">
                <p><strong>Id:</strong> {user.id}</p>
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
            </div>
            <div className="form-actions">
                <Link className="btn-primary" to={`/users/${user.id}/edit`}>Edit</Link>
                <button
                    className="btn-secondary danger"
                    onClick={() => {
                        deleteUser(user.id);
                        navigate("/users");
                    }}
                >
                    Delete
                </button>
                <Link className="btn-secondary" to="/users">Back</Link>
            </div>
        </div>
    );
}

export default UserDetail;
