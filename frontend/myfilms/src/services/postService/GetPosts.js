const base_url = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function GetPostsRequest(id = ''){
    const api_url = id ? `${base_url}/BlogPost/Post/${id}` : `${base_url}/BlogPost/BlogPosts`;
    
    try{
        const request = await fetch(api_url);
        
        if(request.status === 204)
            return 'Nenhum Post Disponível';
        
        const data = await request.json();
        return data;
    }catch(err){
        throw new Error('Ocorreu um Erro', err);
    }
}