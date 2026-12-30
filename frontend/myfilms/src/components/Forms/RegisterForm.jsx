import './css/loginStyle.css'

export default function RegisterForm({handleSubmit, userName, setUserName, email, setEmail, password, setPassword}){
    return(
        <>
            <div className="login-page">
                <form className="login-container" onSubmit={handleSubmit}>
                    <h2 className="form-title">Registre-se no MyFilms</h2>
                    <h4 className="form-label">Username</h4>
                    <input type="text" placeholder="Informe seu username" value={userName} onChange={(e) => setUserName(e.target.value)} required></input>
                    <h4 className="form-label">Email</h4>
                    <input type="email" placeholder="Informe seu email" value={email} onChange={(e) => setEmail(e.target.value)} required></input>
                    <h4 className="form-label">Password</h4>
                    <input type="password" placeholder="Informe sua senha" value={password} onChange={(e) => setPassword(e.target.value)} required></input>
                    <br></br>
                    <button className="form-button" type="submit">
                        Registrar
                    </button>
                </form>
            </div>
            </>
    )
}