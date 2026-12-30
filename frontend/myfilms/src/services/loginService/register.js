const base_url = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function RegisterRequest(value = { }){
    try{
    const api_url = `${base_url}/Register`;

    const request = await fetch(api_url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body:JSON.stringify({ userName:value.userName, email: value.email, password: value.password })
    });

    if(request.status === 500){
        const text = await request.text()
        const data = text ? JSON.parse(text) : text
        window.location.href = '/error';
        return data;
    }

    const data = await request.json();
    return data

    }catch(error){
        throw new Error('Error in request:', error)
    }
}