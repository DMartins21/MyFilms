const base_url = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function DeletePostRequest(id = ''){
    const api_url = `${base_url}/BlogPost/DeletePost/${id}`
    
    try{
        const request = await fetch(api_url, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${sessionStorage.getItem('tokenSession')}`
        }});
        
        if(request.status === 401){
            window.location.href = '/unauthorized';
        }
        if(request.status === 404)
            return 'Nenhum Post Encontrado';
        
        if(request.status === 204)
            return {success: true, message: 'Post Deletado!'};

    }catch(err){
        throw new Error('Ocorreu um Erro', err);
    }
}