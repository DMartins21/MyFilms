import UserForm from "../../components/Forms/UserForm";
import { useState } from "react";
import { toast } from "react-toastify";
import Api from "../../services/userApi";
import { useNavigate } from "react-router-dom";

function ModifyUser(){
    const navigate = useNavigate()
    const [ name, setName ] = useState('');
    const [ lastName, setLastName ] = useState('');
    const [ profilePictureUrl, setProfilePictureUrl ] = useState('');
    const [ birthDate, setBirthDate ] = useState('');

    const modifyUser = async (name, lastName, profilePictureUrl, birthDate) => {
        try{
            await Api('modifiedClient', {
                method : 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${sessionStorage.getItem('tokenSession')}`
                },
                body: JSON.stringify({
                    name,
                    lastName,
                    profilePictureUrl,
                    birthDate
                })
            });
            toast.success('Usuário Modificado!');
            navigate('/client/myUser');
        }catch(e){
            console.error(e)
            toast.error('Ops... Ocorreu um erro');
        }
    }


    const handleSubmit = async e => {
        e.preventDefault();
        await modifyUser(name, lastName, profilePictureUrl, birthDate);
    }

    return(
        <>
            <UserForm
                handleSubmit={handleSubmit}
                name={name}
                setName={setName}
                lastName={lastName}
                setLastName={setLastName}
                profilePictureUrl={profilePictureUrl}
                setProfilePictureUrl={setProfilePictureUrl}
                birthDate={birthDate}
                setBirthDate={setBirthDate}
            />
        </>
    )
}

export default ModifyUser