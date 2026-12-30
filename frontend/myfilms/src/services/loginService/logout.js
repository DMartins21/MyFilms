const base_url = import.meta.env.VITE_REACT_PUBLIC_API_URL;

export default async function LogoutRequest(){
    try{
    const api_url = `${base_url}/Revoke`;

    const request = await fetch(api_url, {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${sessionStorage.getItem('tokenSession')}`
        },
    });

    if(request.status === 404)
        window.location.href = '/error';
    
    return {success: 'true', message: 'Logout Efetuado'}

    }catch(error){
        throw new Error('Error in request:', error)
    }
}