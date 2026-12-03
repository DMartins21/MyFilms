import './css/userFormStyle.css';

export default function UserForm({ handleSubmit, name, setName, lastName, setLastName, profilePictureUrl, setProfilePictureUrl, birthDate, setBirthDate }) {
    return (
        <>
            <div className="UserFormContainer">
                <form className="formUser" onSubmit={handleSubmit}>
                    <h2>Informações Sobre seu Perfil</h2>
                    <label htmlFor='name'>Nome</label>
                    <input id='name' className="inputName" type="text" placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} required />
                    <label htmlFor='lastname'>Sobrenome</label>
                    <input id='lastname' className="inputLastName" type="text" placeholder="Seu Sobrenome" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    <label htmlFor='profilepic'>Foto de Perfil</label>
                    <input id='profilepic' className="inputProfilePicture" type="url" placeholder="Coloque uma URL de imagem" value={profilePictureUrl} onChange={(e) => setProfilePictureUrl(e.target.value)} />
                    <label htmlFor='birthdate'>Data de Nascimento</label>
                    <input id='birthdate' className="inputBirthDate" type="date" placeholder="Seu Aniversário" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
                    <button type="submit" className="btn btn-submit">Alterar Dados</button>
                </form>
            </div>
        </>
    )
}