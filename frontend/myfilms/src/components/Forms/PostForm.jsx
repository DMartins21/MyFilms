import './css/PostForm.css';

export default function PostForm({ handleSubmit, title, setTitle, content, setContent, typeContent, setTypeContent }){
    return(
        <>
            <div className="newpost-card">
                <form className="newpost-infos" onSubmit={handleSubmit}>
                    <span className="info-title">Informe o Titulo</span>
                    <input className="input-value" type="text" placeholder="Titulo do Post" value={title} onChange={(e) => setTitle(e.target.value)} required></input>
                    <textarea className="input-value-content" type="text" placeholder="Escreva seu post" value={content} onChange={(e) => setContent(e.target.value)} required></textarea>
                    <input className="input-value-typeContent" type="text" placeholder="Tipo do conteúdo" value={typeContent} onChange={(e) => setTypeContent(e.target.value)} required></input>
                    <button className="form-button" type="submit">Enviar Post</button>
                </form>
            </div>
        </>
    )
}