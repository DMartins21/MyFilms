const base_url = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function LoginRequest(value = { }){
    try{
    const api_url = `${base_url}/Login`;

    const request = await fetch(api_url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body:JSON.stringify({ userName:value.userName, password: value.password })
    });

    if(request.status === 401)
        window.location.href = '/unauthorized';

    const data = await request.json();
    return data

    }catch(error){
        throw new Error('Error in request:', error)
    }
}