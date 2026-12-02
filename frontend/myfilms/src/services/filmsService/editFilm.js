const baseUrl = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function GetFilms(id, value = {}){
    try{
        const request = await fetch(`${baseUrl}/api/Filme/Alterar/${encodeURIComponent(id)}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json-patch+json',
                'Authorization': `Bearer ${sessionStorage.getItem('tokenSession')}`,
            },
            body: JSON.stringify(value)
        })
        if(request.status === 204){
            return {success: true, message: 'Filme atualizado com sucesso'};
        }
        const responseText = await request.text();
        if(!responseText){
            throw new Error(request.status);
        }
        let data;
        try{
            data = JSON.parse(responseText);
        }catch{
            data = responseText;
        }
        
        return data;

    }catch(error){
        console.error(error)
        throw new Error('Erro ao buscar filmes', error);
    }
}