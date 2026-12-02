const baseUrl = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function GetFilms(value = ''){
    try{
        const apiUrl = value ? `${baseUrl}/api/Filme/${encodeURIComponent(value)}` : `${baseUrl}/api/Filme`
        const request = await fetch(apiUrl)
        if(request.status !== 200){
            const data = await request.json()
            throw new Error({ message: data.message, status: request.statusText });
        }
        const data = await request.json()
        return data
    }catch(error){
        console.error(error)
        throw new Error('Erro ao buscar filmes', error);
    }
}