import {useState, useEffect} from 'react'
import FilmPage from '../../components/Films/FilmsPage'
import Error from '../Error'
import getFilms from '../../services/filmsService/getFilms'

function Filmes()
{

    const [filmes, setFilmes] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        
        async function getFilme()
        {
            try{
                const data = await getFilms()
                setFilmes(data)
            }catch(error){
                console.error("Ocorreu um erro", error)
            }finally{
                setLoading(false)
            }
        }

        getFilme()

    },[])

        if(loading) {
            return(
                <>
                    <div className="filmes-container">
                    <h2>Carregando...</h2>
                    </div>
                </>
            )
        }

        if(!filmes || filmes === undefined){
            return(
                <>
                   <Error/>
                </>
            )
        }

        return(
        <>
            <FilmPage filmes={filmes}/>
        </>
    )
}

export default Filmes