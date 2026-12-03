import { useParams } from 'react-router-dom'
import api from '../../services/blogPostApi'
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import PostForm from '../../components/Forms/PostForm'; 

function UpdatePost(){

    const { id } = useParams();
    const [post, setPost] = useState(null)
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [typeContent, setTypeContent] = useState('');

    async function update(){
        try {
             await api(`UpdatePost/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${sessionStorage.getItem('tokenSession')}`
                },
                body: JSON.stringify({ title, content, typeContent })
            });
        } catch (error) {
            console.error(error);
            return;
        }
        toast.info('Post Atualizado!');
    }


    useEffect(() => {
        async function getPost() {
            try {
                const data = await api(`Post/${id}`);
                setPost(data);
                setTitle(data.title)
                setContent(data.content)
                setTypeContent(data.typeContent)
            } catch (error) {
                console.error(error);
                return;
            }
        }

        getPost();
    
    }, [id])


    const handleSubmit = async(e) => {
        e.preventDefault();
        await update(title, content, typeContent);
    }

    return(
        <>
            <PostForm 
            handleSubmit={handleSubmit}
            title={title}
            setTitle={setTitle}
            content={content}
            setContent={setContent}
            typeContent={typeContent}
            setTypeContent={setTypeContent}
            />
        </>
    )

}

export default  UpdatePost 