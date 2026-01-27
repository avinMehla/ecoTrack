import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const {setisAuthenticated} = useAuth;
    const navigate = useNavigate();

    const handleLogin = () => {
        setisAuthenticated(true);
        navigate("/");

    }
    return (
        <>
        <h3>Login</h3>
        <button onClick={{handleLogin}}> Login</button>
    </>
    )
}
export default Login;