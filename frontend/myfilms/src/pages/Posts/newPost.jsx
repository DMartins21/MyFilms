import { useState } from "react";
import PostForm from '../../components/Forms/PostForm';
import NewPostRequest from '../../services/postService/NewPost'
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function NewPost(){
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [typeContent, setTypeContent] = useState('');

    const navigate = useNavigate();

    async function createPost(title, content, typeContent){
        try{
       await NewPostRequest({ title, content, typeContent })
        }catch(e){
            console.error(e);
            return;
        }
        toast.success('post criado com sucesso')
        navigate('/posts')
    }

    const handleSubmit = async(e) =>{
        e.preventDefault()
        await createPost(title, content, typeContent);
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

export default NewPost;