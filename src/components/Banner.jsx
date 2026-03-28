import React from 'react';
import bannerImg from '../assets/imgi_26_bannera8a622c8-5a92-4e.png'

const Banner = () => {
  return (
    <div className='d-flex justify-content-center' style={{ backgroundColor: "#6F06C0", width: '100%', }}>
      <img src={bannerImg} className='p-3' style={{ width: '60%' }} alt="" />
    </div>
  )
}

export default Banner