import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import bannerIMG1 from '../../../assets/img1.jpg'
import bannerIMG2 from '../../../assets/img2.jpg'
import bannerIMG3 from '../../../assets/img3.jpg'

const Banner = () => {
    return (
        <Carousel  autoPlay={true} infiniteLoop={true} >
            <div className=' h-[400px] cover'>
                <img src={bannerIMG1} />
                
            </div>
            <div className=' h-[400px] '>
                <img src={bannerIMG2} />
                
            </div>
            <div className=' h-[400px] '>
                <img src={bannerIMG3}/>
               
            </div>
        </Carousel>
    );
};

export default Banner;