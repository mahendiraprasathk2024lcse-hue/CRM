import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useUsers } from "./UsersContext";

function UserForm() {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const { getUser, addUser, updateUser } = useUsers();
    const navigate = useNavigate();

    const existing = isEdit ? getUser(id) : null;
    const [form, setForm] = useState({
        name: existing ? existing.name : "",
        username: existing ? existing.username : "",
        email: existing ? existing.email : "",
    });
    const [error, setError] = useState("");

    if (isEdit && !existing) {
        return (
            <div className="page">
                <h2>User not found</h2>
                <button className="btn-primary" onClick={() => navigate("/users")}>
                    Back to Users
                </button>
            </div>
        );
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.username) {
            setError("Name and username are required.");
            return;
        }
        if (isEdit) {
            updateUser(Number(id), form);
        } else {
            addUser(form);
        }
        navigate("/users");
    };

    return (
        <div className="page">
            <h2>{isEdit ? "Edit User" : "Add User"}</h2>
            {error && <p className="form-error">{error}</p>}
            <form className="user-form" onSubmit={handleSubmit}>
                <label>
                    Name
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full name"
                    />
                </label>
                <label>
                    Username
                    <input
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        placeholder="Username"
                    />
                </label>
                <label>
                    Email
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="email@example.com"
                    />
                </label>
                <div className="form-actions">
                    <button type="submit" className="btn-primary">
                        {isEdit ? "Update" : "Create"}
                    </button>
                    <button type="button" className="btn-secondary" onClick={() => navigate("/users")}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default UserForm;
