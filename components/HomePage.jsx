import React, { useContext } from 'react'
import Navbar from '../components/Navbar'
import Card from '../components/Card'
import employee_data from '../public/mock_data'
import { EmpContext } from '../src/App';

export const HomePage = (props) => {

  return (
      <>
        <Navbar />
        <div className='card_row'>
          {props.arr.length === 0 ? (
            <h1>No Results Found</h1>
          ) : (
            props.arr.map((emp, i) => (
              <Card
                key={i}
                name={emp.name}
                image={emp.image}
                age={emp.age}
                stars={emp.stars}
                depart={emp.department}
              />
            ))
          )}
        </div>
      </>
    )
}
