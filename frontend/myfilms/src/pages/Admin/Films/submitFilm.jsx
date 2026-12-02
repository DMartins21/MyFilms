import { useState } from 'react';
import FormFilmSubmit from '../../../components/Forms/FormFilm';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import postFilm from '../../../services/filmsService/postFilm';
function SubmitFilm()
{
    // const [filme, setFilme] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [genre, setGenre] = useState(['']);
    const [releaseDate, setReleaseDate] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [thumbnailUrl, setThumbnailUrl] = useState('');
    const navigate = useNavigate();

    const createFilm = async(filme) => {
        try{
            await postFilm(filme)
            toast.success("Filme Cadastrado com Sucesso")
            navigate('/filmes')
        }
        catch(e){
            console.error('Um erro ocorreu:', e)
            toast.error('Erro ao cadastrar filme')
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        createFilm({title, description, genre: Array.isArray(genre) ? genre.filter(Boolean) : [genre], releaseDate, imageUrl, thumbnailUrl});
    }

    return(
        <>
            <FormFilmSubmit
                title={title}
                setTitle={setTitle}
                description={description}
                setDescription={setDescription}
                genre={genre}
                setGenre={setGenre}
                releaseDate={releaseDate}
                setReleaseDate={setReleaseDate}
                imageUrl={imageUrl}
                setImageUrl={setImageUrl}
                thumbnailUrl={thumbnailUrl}
                setThumbnailUrl={setThumbnailUrl}
                handleSubmit={handleSubmit}
            />
        </>
    )

}

export default SubmitFilm;