import editFilm from '../../../services/filmsService/editFilm';
import getFilmById from '../../../services/filmsService/getFilms';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import FormFilmSubmit from '../../../components/Forms/FormFilm';

export default function EditFilm(){
    const { id } = useParams();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [genre, setGenre] = useState(['']);
    const [releaseDate, setReleaseDate] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [thumbnailUrl, setThumbnailUrl] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchFilm = async () => {
            try {
                const film = await getFilmById(id);
                setTitle(film.title);
                setDescription(film.description);
                setGenre(film.genre);
                setReleaseDate(film.releaseDate);
                setImageUrl(film.imageUrl);
                setThumbnailUrl(film.thumbnailUrl);
            } catch (error) {
                console.error(error);
                toast.error('Erro ao buscar filme');
            }
        };
        fetchFilm();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            await editFilm(id, {
                title,
                description,
                genre: Array.isArray(genre) ? genre.filter(Boolean) : [genre],
                releaseDate,
                imageUrl,
                thumbnailUrl
            });
            toast.success('Filme editado com sucesso');
            navigate('/filmes');
        }catch(error){
            toast.error('Erro ao editar filme');
            console.error(error);
            return;
        }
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