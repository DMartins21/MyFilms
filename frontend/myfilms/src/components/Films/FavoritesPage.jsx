import { Box, Button, Card, Image } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import './css/adminFilmsCard.css'

export default function AdminFilmsCard({ filmes, handleDeleteFilm }) {
    const navigate = useNavigate();
    return (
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