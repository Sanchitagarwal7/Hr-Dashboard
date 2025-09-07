import React from 'react'

export const Stars = (props) => {

    let number_of_stars = parseInt(props.stars);
    let remaining_stars = 5-number_of_stars;

  return (
    <>
        <span>{[...Array(number_of_stars)].map((_, i)=>{return <i key={`solid-${i}`} className="fa-solid fa-star fa-lg yellow_star"></i>})}</span>
        <span>{[...Array(remaining_stars)].map((_, i)=>{return <i key={`empty-${i}`} className="fa-regular fa-star fa-lg red_star"></i>})}</span>
    </>
  )
}
