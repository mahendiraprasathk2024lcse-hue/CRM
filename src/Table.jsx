import { Link } from "react-router-dom";
import { useUsers } from "./UsersContext";

function Table() {
    const { users, deleteUser } = useUsers();

    if (users.length === 0) {
        return (
            <div className="page">
                <h2>Users</h2>
                <p>No users yet. Add your first one.</p>
                <Link className="btn-primary" to="/users/new">Add User</Link>
            </div>
        );
    }

    return (
        <div className="page">
            <div className="page-header">
                <h2>Users</h2>
                <Link className="btn-primary" to="/users/new">+ Add User</Link>
            </div>
            <table className="crud-table">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>
                                <Link to={`/users/${item.id}`}>{item.name}</Link>
                            </td>
                            <td>{item.username}</td>
                            <td>{item.email}</td>
                            <td>
                                <Link className="btn-small" to={`/users/${item.id}/edit`}>Edit</Link>
                                <button className="btn-small danger" onClick={() => deleteUser(item.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Table;
