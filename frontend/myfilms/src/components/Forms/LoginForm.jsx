import './css/loginstyle.css'
import { Link } from "react-router-dom"

export default function LoginForm({handleSubmit, userName, setUserName, password, setPassword}){
    return(
        <>
            <div className="login-page">
                <form className="login-container" onSubmit={handleSubmit}>
                    <h2 className="form-title">Bem Vindo ao MyFilms</h2>
                    <h4 className="form-label">Username</h4>
                    <input type="text" placeholder="Informe seu username" value={userName} onChange={(e) => setUserName(e.target.value)} required></input>
                    <h4 className="form-label">Password</h4>
                    <input type="password" placeholder="Informe sua senha" value={password} onChange={(e) => setPassword(e.target.value)} required ></input>
                    <br></br>
                    <Link to={'/register'} className="registerBtn">Criar Conta</Link>
                    <button className="form-button" type="submit">
                        Login
                    </button>
                </form>
            </div>
            </>
    )
}