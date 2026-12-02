const baseUrl = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function PostFilm(value = {}){
    try{
        if(Object.keys(value).length === 0){
            throw new Error('Nenhum valor fornecido para registrar o filme', {status: 400});
        }
        const apiUrl = `${baseUrl}/api/Filme/CreateFilm`;
        const request = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${sessionStorage.getItem('tokenSession')}`,
            },
            body: JSON.stringify(value)
        })
        if(request.status !== 201){
            const data = await request.json()
            throw new Error({ message: data.message, status: request.statusText });
        }
        let message = await request.text();
        if(!message){
            return { success: true, message: `Filme ${value.title} registrado com sucesso` };
        }
        const data = JSON.parse(message);
        
        return data

    }catch(error){
        console.error(error)
        throw new Error('Erro ao registrar filme', error);
    }
}