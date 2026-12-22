const base_url = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function UpdatePostRequest(id = '', value = {}){
    const api_url = `${base_url}/BlogPost/UpdatePost/${id}`
    
    try{
        const request = await fetch(api_url, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${sessionStorage.getItem('tokenSession')}`
                },
                body: JSON.stringify(value)
            });
        
        if(request.status === 401){
            window.location.href = '/unauthorized';
        }
        if(request.status === 404)
            return 'Nenhum Post Encontrado';
        
        if(request.status === 204)
            return {success: true, message: 'Post Atualizado!'};

    }catch(err){
        throw new Error('Ocorreu um Erro', err);
    }
}