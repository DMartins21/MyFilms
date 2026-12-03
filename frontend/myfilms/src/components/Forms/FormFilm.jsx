import './css/filmFormStyle.css';

export default function FormFilmSubmit({ 
    handleSubmit, title, setTitle, description, setDescription, genre, setGenre, releaseDate, setReleaseDate, thumbnailUrl, setThumbnailUrl, imageUrl, setImageUrl }) {
        return(
        <>
            <div className="film-page">
               <form className="form-submit" onSubmit={handleSubmit}>
                               <h2>Cadastrar Filme</h2>

                <label>Titulo</label>
                <input type= "text" placeholder="Titulo" value={title} onChange={(e) => setTitle(e.target.value)} required max-length="150"></input>
                
                <label>Descrição</label>
                <textarea id="description" rows="4" placeholder="Descrição" value={description} onChange={(e) => setDescription(e.target.value)} maxLength="500"></textarea>
                
                <label>Genero</label>
                <input type= "text" placeholder="Genero" value={genre} onChange={(e) => setGenre(e.target.value)} maxLength="255"></input>
                
                <label>Lançamento</label>
                <input type= "date" placeholder="Ano de Lançamento" value={releaseDate} onChange={(e) => setReleaseDate(e.target.value)}  required></input>
                
                <label>Imagem URL</label>
                <input type= "text" placeholder="URL da Imagem" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}></input>
                
                <label>Thumbnail URL</label>
                <input type= "text" placeholder="URL do Thumbnail" value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)}></input>
                
                <button type="submit" className="btn btn-submit">Cadastrar</button>
               </form>
            </div>
        </>
    )
}