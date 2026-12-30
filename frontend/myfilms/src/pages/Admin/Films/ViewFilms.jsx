import Films from '../../../services/filmsService/getFilms';
import DeleteFilm from '../../../services/filmsService/deleteFilm';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import AdminFilmsCard from '../../../components/Films/FavoritesPage';


export default function AdminFilms(){

    const [filmes, setFilmes] = useState([])

    useEffect(() => {
    async function getFilms() {
    try{
        const data = await Films()
        setFilmes(data)
    }catch(error){
        console.error(error)
        toast.error('Erro ao buscar filmes');
        return;
    }}
    getFilms()
},[])

async function handleDeleteFilm(id){
    try{
        await DeleteFilm(id);
        toast.success('Filme deletado com sucesso');
        setTimeout(() => {
            window.location.reload()
        }, 5000)
    }catch(error){
        console.error(error)
        toast.error('Erro ao deletar filme');
        return;
    }
}

return(
    <>
        <AdminFilmsCard filmes={filmes} handleDeleteFilm={handleDeleteFilm}/>
    </>
)


}