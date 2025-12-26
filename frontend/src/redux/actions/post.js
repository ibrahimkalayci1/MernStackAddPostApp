import axios from "axios"
import { toast } from "react-toastify";
export const createPostAction = (postData) => async(dispatch) => {
    try {
        const {data} = await axios.post("http://localhost:3030/createPost",postData);
        dispatch({type:"CREATE_POST", payload:data})
    } catch (error) {
        console.log(error)
        toast.error(error.response?.data?.message , {
            position: "top-right",
            autoClose: 5000,
        });
    }
}

export const getPostsAction = () => async(dispatch) => {
    try {
        const {data} = await axios.get("http://localhost:3030/getPosts");
        dispatch({type:"GET_POSTS", payload:data})
    } catch (error) {
        console.log(error)
        toast.error(error.response?.data?.message , {
            position: "top-right",
            autoClose: 5000,
        });
    }
}


export const updatePostAction = (id,postData) => async(dispatch) => {
    try {
        const {data} = await axios.patch(`http://localhost:3030/updatePost/${id}`, postData);
        dispatch({type:"UPDATE_POST", payload:data})
    } catch (error) {
        console.log(error)
        toast.error(error.response?.data?.message , {
            position: "top-right",
            autoClose: 5000,
        });
    }
}

export const deletePostAction = (id) => async(dispatch) => {
    try {
        const {data} = await axios.delete(`http://localhost:3030/deletePost/${id}`);
        dispatch({type:"DELETE_POST", payload:id})
        toast.success(data.message || "Silme İşlemi Başarılı", {
            position: "top-right",
            autoClose: 5000,
        });
    } catch (error) {
        console.log(error)
        toast.error(error.response?.data?.message , {
            position: "top-right",
            autoClose: 5000,
        });
    }
}