import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Table from "./Table";
import UserForm from "./UserForm";
import UserDetail from "./UserDetail";
import About from "./About";
import { UsersProvider } from "./UsersContext";

function App() {
    return (
        <BrowserRouter>
            <UsersProvider>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/users" element={<Table />} />
                    <Route path="/users/new" element={<UserForm />} />
                    <Route path="/users/:id" element={<UserDetail />} />
                    <Route path="/users/:id/edit" element={<UserForm />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </UsersProvider>
        </BrowserRouter>
    );
}

export default App;
