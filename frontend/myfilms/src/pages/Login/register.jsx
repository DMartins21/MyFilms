import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RegisterRequest from '../../services/loginService/register';
import { toast } from 'react-toastify';
import './css/loginStyle.css';
import RegisterForm from '../../components/Forms/RegisterForm';


function Register() {
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMsg] = useState('')
    const navigate = useNavigate()


    const registerUser = async (userName, email, password) => {
        try {
            const data = await RegisterRequest({ userName, email, password })
            
            console.log('Register success', data)
            navigate('/Login')
            toast.success("Usuário Registrado")

        } catch (e) {
            console.error('Um erro ocorreu:', e)
            setErrorMsg(`${e}`)
            toast.error(e.message)
        }
    }

    useEffect(() => {
        if(errorMessage){
            const timer = setTimeout(() => setErrorMsg(''), 1500)
            return () => clearTimeout(timer)
        }
    }, [errorMessage])

    function validaSenha(senha){
        const regras = {
            tamanhoMinimo: senha.length > 6,
            temMinuscula: /[a-z]/.test(senha),
            temMaiuscula: /[A-Z]/.test(senha),
            temDigito:  /\d/.test(senha),
            temCaractereEspecial: /[^a-zA-Z0-9]/.test(senha)
        }

        const valida = Object.values(regras).every(Boolean)
        return {valida, regras}
    }

    const handleSubmit = async e => {
        e.preventDefault()
        
        const senhaIsValid = validaSenha(password)

        if(!senhaIsValid.valida){
            setErrorMsg('Erro ao Validar Senha', senhaIsValid.regras)
            toast.error('Senha Inválida')
            return
        }

        const registerData = await registerUser(userName, email , password)
        if (!registerData) {
            return
        }
    }

    return (
        <>
            <RegisterForm
            handleSubmit={handleSubmit}
            userName={userName}
            setUserName={setUserName}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            />
        </>
    )
}

export default Register;