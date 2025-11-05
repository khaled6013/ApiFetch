import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductD = () => {
    let productId = useParams()
    let [singleProduct, setSingleProduct] = useState({})
    let singleData =()=>{
        axios.get(`https://dummyjson.com/products/${productId.id}`).then((res)=>{
         setSingleProduct(res.data)
        })
    }
    useEffect(()=>{
        singleData()
    },[])
  return (
    <>
     <div className="py-10">
        <div className="w-10/12 mx-auto">
          <img src={singleProduct.thumbnail} className="aspect-square w-[300px] rounded-lg bg-gray-200 object-cover group-hover:opacity-75 xl:aspect-7/8" />
          <p className='font-bold'>${singleProduct.price}</p>
          <p className='font-medium text-[25px] pt-2'>{singleProduct.title}</p>
          <p className='font-normal text-[16px] pt-5'>{singleProduct.description}</p>
        </div>
     </div>
    </>
  )
}

export default ProductD