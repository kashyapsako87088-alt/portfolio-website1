import React from 'react'
import dia1 from '../Assests/dia1.jpg';
import dia2 from '../Assests/dia2.jpg';
import dia3 from '../Assests/dia3.jpg';
import dia4 from '../Assests/dia4.jpg';


const Services = () => {
  return (
    <div className='service-container'>
      <h1>Our Diamond Services</h1>
      <div className='services'>

        <div className='service-card'>
          <img src={dia4} alt="diamond1" className='service-image'/>
          <h2>Diamond Cutting</h2>
          <p>We offer precision diamond cutting using the latest technology to ensure perfect shape and brilliance.</p>
        </div>
        {/* //service 2 */}
        <div className='service-card'>
          <img src={dia3} alt="diamond2" className='service-image'/>
          <h2>Diamond Polishing</h2>
          <p>Our expert team provides exceptional Polishing services to bring out the natural shine of your diamonds. </p>
        </div>
        {/* //service 3 */}
        <div className='service-card'>
          <img src={dia2} alt="diamond3" className='service-image'/>
          <h2>Diamond Grading</h2>
          <p>Our expert team provides exceptional grading services to bring out the bestest to  your diamonds. </p>
          </div>
          
          <div className='service-card'>
          <img src={dia1} alt="diamond4" className='service-image'/>
          <h2>Custom Diamonds</h2>
          <p>Our expert team provides exceptional custom diamonds services to bring out the latest designs of  diamonds. </p>
        </div>
        </div>
      </div>
  )
}

export default Services