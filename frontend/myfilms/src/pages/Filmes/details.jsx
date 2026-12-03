import {useState, useEffect} from 'react'
import {useParams, Link} from 'react-router-dom'
import Error from '../Error'
import './css/styleDetails.css'
import { toast } from 'react-toastify'
import UserApi from '../../services/userApi'
import getFilms from '../../services/filmsService/getFilms'


function Details()
{
    const { id } = useParams()
    const [filme, setFilme] = useState(null)

    useEffect(() => {

        async function getDetails(){
            try{
                const data = await getFilms(id)
                setFilme(data)
            }catch(error){
                console.error('Ocorreu um erro na requisição:', error)
            }
        }

        getDetails()

    },[id])

    if(!filme)
        return(
        <>
            <Error />
        </>)
    async function inFavList()
    {
        const list = JSON.parse(sessionStorage.getItem('Favorites') || '[]')
        const inList = list.some(f => f.id == id)
        if(inList)
        {
            toast.info('Filme já está na lista de favoritos')
            return
        }
        await handleFav()
    }
    async function handleFav(){
        try{
            await UserApi(`favoritarFilme?idFilme=${id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${sessionStorage.getItem('tokenSession')}`
                }
            })
            toast.success('Filme Favoritado!')
        }catch{
            return
        }
    }

    return(
        <>
            <div className="filme-detalhes-container" style={{ backgroundImage: `url(${filme.imageUrl})` }}>
                <div className="filme-detalhe-overlay">
                <h2 className="Apresentacao">Detalhes Do Filme : {filme.title}</h2>
            <div className="filme-detalhe-conteudo">
                <img src={filme.thumbnailUrl} alt={filme.title} className="filme-imagem"/>
                <div className="filme-info-principal">
                    <h3 className="filme-titulo">{filme.title}</h3>
                    <p className="filme-descricao">{filme.description}</p>
                </div>
                <div className="filme-info-lateral">
                    <div className="filme-info-box">
                         <span className="filme-info-label">Lançamento:</span>
                         <span className="filme-info-valor">{filme.releaseDate}</span>
                    </div>
                <div className="filme-info-box">
                    <span className="filme-info-label">Gênero:</span>
                    <span className="filme-info-valor">{Array.isArray(filme.genre) ? filme.genre.join(', ') : filme.g}</span>
                </div>
                </div>
            </div>
             <Link to="/filmes" className='filme-voltar'>Voltar</Link>
             <br></br>
             <button onClick={inFavList} className='favButton'>Favoritar</button>
            </div>
        </div>
        </>
    )
}

export default Details