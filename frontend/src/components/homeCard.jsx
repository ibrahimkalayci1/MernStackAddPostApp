import React from 'react'
import { MdDelete } from "react-icons/md";
import { RxUpdate } from "react-icons/rx";
import { useDispatch } from 'react-redux';
import { deletePostAction, updatePostAction } from '../redux/actions/post';

const HomeCard = ({post}) => {
const dispatch = useDispatch()
const updatePost = (id) => {
  dispatch  ({type:"MODAL", payload: {open:true, updateId: id }})
}

const deletePost = (id) => {
   dispatch(deletePostAction(id))
}

  return (
    <div className='relative w-1/4 border p-3 rounded-md bg-gray-50 mx-5 ' >
        <div className='font-bold text-xl ' >{post?.title}</div>
        <div className='to-gray-700 text-sm ' >{post?.description}</div>
        <div className='flex items-center justify-between mt-4'  >
            <span className=' text-xs text-gray-500  ' >{post?.user}</span>
            <span className=' text-xs text-gray-500  ' >{(post?.date)?.substring(0,10)}</span>
        </div>
        <div className='absolute -top-3 -right-3 flex items-center' >
        <MdDelete onClick={() => deletePost(post._id) } size={25} className='bg-red-500 rounded-full text-white p-1 cursor-pointer' />
        <RxUpdate onClick={() => updatePost (post._id) } size={25} className=' bg-red-500 rounded-full text-white p-1 cursor-pointer'/>

        </div>
    </div>
  )
}

export default HomeCard