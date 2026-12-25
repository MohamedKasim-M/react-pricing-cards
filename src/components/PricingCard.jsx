import React from 'react'

const PricingCard = ({data}) => {
  return (
    <div className='card'>
        <div className='card-content'>
            <h4>{data.title}</h4>
            <h3>{data.price}</h3>

            <ul>

              <li>{data.features.map( (feature) => {
                return <li className={feature.available ? "dark" : "light"}><i className={`fa-solid ${feature.available ? "fa-check " : "fa-x"}`}></i>{feature.text}</li>
              })}</li>
              
            </ul>
        </div>

        <div className='btn'>
            <button>BUTTON</button>
        </div>
    </div>
  )
}

export default PricingCard