import React, {useState} from 'react'
import './App.css'
import PricingCard from './components/PricingCard.jsx'
import pricingPlans from './data/pricingData'

const App = () => {  

  return (
    <>
    <div className='container'>

      {pricingPlans.map( (plan) => {
        return <PricingCard key={plan.id} data= {plan}/>
         
      })}

    </div>
    </>
  )
}

export default App