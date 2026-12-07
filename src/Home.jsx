import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="page">
            <h1>Welcome to UserApp</h1>
            <p>Manage your users easily with our simple CRUD interface.</p>
            <Link to="/users" className="btn-primary">Go to Users</Link>
        </div>
    );
}

export default Home;
