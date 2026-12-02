import { Link } from 'react-router-dom';
import './css/getFilms.css'

export default function FilmPage( {filmes} ){
    return(
        <>
            <div className="filmes-container">
            <h2>Veja o que há de novo</h2>

            <div className="filmes-grid">
                {filmes.map( filme => (
                <article key={filme.id} className='getFilmes'>
                    <h3 className='filme-titulo'>{filme.title}</h3>
                    <img src={filme.thumbnailUrl} alt={filme.title}></img>
                    <span className='filme-descricao'>{filme.description}</span>
                    <Link to={`${filme.id}`}>Ver Detalhes</Link>
                </article>

                ))}

            </div>
        </div>
        </>
    )
}