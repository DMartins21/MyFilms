import Films from '../../../services/filmsService/getFilms';
import DeleteFilm from '../../../services/filmsService/deleteFilm';
import { useState, useEffect } from 'react';
import './css/filmsPage.css'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Box, Button, Card, Image } from "@chakra-ui/react"



export default function AdminFilms(){

    const [filmes, setFilmes] = useState([])
    const navigate = useNavigate()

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
        <div className='admin-films-grid'>
        {filmes.map(filmes => (
            <Card.Root key={filmes.id} width={400} overflow={'hidden'}>
                <Box>
                <Image src={filmes.thumbnailUrl}></Image>
                <Card.Body>
                <Card.Title>{filmes.title}</Card.Title>
                <Card.Description>{filmes.description}</Card.Description>
                <Card.Footer>
                    <Button colorPalette={'yellow'} variant={'outline'}
                    onClick={() => navigate(`/admin/filmes/${filmes.id}/editar`)}>
                        Editar
                    </Button>
                    <Button colorPalette={'red'} onClick={
                        () => handleDeleteFilm(filmes.id)
                        }>
                        Deletar
                    </Button>
                </Card.Footer>
                </Card.Body>
                </Box>
            </Card.Root>    
        ))}
        </div>
    </>
)


}