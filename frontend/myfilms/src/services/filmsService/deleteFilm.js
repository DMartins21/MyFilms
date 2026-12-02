const baseUrl = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function DeleteFilm( id ){
    try{
    const request = await fetch(`${baseUrl}/api/Filme/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${sessionStorage.getItem('tokenSession')}`
        }
    })
    if(request.status === 401 || request.status === 403){
        throw new Error('Não autorizado', { status: request.status });
    }

    if(request.status === 404){
        throw new Error('Filme não encontrado na base de dados', { status: request.status });
    }
    
    let data = null;

    if(request.status !== 204){
        const text = await request.text();
        if(text){
            try{
                data = JSON.parse(text);
            }catch {
                data = text;
            }
        }
    }
    return data;    


    }catch(error){
        throw new Error('Erro ao deletar filme', error);
    }
}
