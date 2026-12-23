import React from 'react'

export default function Services() {
    const services = [
        "Web Development",
        "UI/UX Design",
        "Digital Marketing" 
    ];
  return (
    <section className='services' id='services'>
        <h2>Our services</h2>
        <div className='service-container'>
            {services.map((service,index)=>
            (
                <div className='service-card' key={index}>
                    <h3>{service}</h3>
                    <p>
                        We provide professional solutions to help your business grow.    
                    </p> 
                </div>  
            ))}
        </div>
    </section>
  )
}
