const base_url = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function NewPostRequest(value = {}){
    const api_url = `${base_url}/BlogPost/NewPost`;
    try{
        const request = await fetch(api_url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json-patch+json',
                'Authorization': `Bearer ${sessionStorage.getItem('tokenSession')}`
            },
            body: JSON.stringify(value)
        })

        if(request.status === 401 || request.status === 403)
            return window.location.href = '/unauthorized';
        if(request.status === 400 || request.status === 500 )
            return window.location.href = '/error';
        return {success: true, message: 'Post Criado!'};
    }catch(err){
        throw new Error('Ocorreu um erro', err);
    }
}