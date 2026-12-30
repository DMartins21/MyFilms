import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../../components/Forms/LoginForm';
import LoginRequest from '../../services/loginService/login';
import { toast } from 'react-toastify';
import './css/loginStyle.css';

function Login() {
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMsg] = useState('');
    const navigate = useNavigate();


    const loginUser = async (userName, password) => {
        try {
            const data = await LoginRequest({ userName, password})
            console.log(data)
            sessionStorage.setItem("tokenSession", data.token)
            setTimeout(() => {
                window.location.reload()
            }, 3500)
            navigate('/user/myUser', { replace: true })
            toast.success("Login Efetuado com Sucesso")

        } catch (e) {
            console.error('Um erro ocorreu:', e)
            setErrorMsg('Usuário ou senha Inválidos')
            toast.error(`Usuário ou senha Inválidos`)
            return null
        }
        
    }

    useEffect(() => {
        if(errorMessage){
            const timer = setTimeout(() => setErrorMsg(''), 3000)
            return () => clearTimeout(timer)
        }
    }, [errorMessage])

    const handleSubmit = async e => {
        e.preventDefault()
        const loginData = await loginUser(userName, password)
        if (!loginData) {
            console.error(errorMessage)
        }
    }

    return (
        <>
           <LoginForm
           handleSubmit={handleSubmit}
           userName={userName}
           setUserName={setUserName}
           password={password}
           setPassword={setPassword}
           />
        </>
    )
}

export default Login;