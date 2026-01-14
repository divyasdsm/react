import React, { useContext } from 'react'
import fridge from "../assets/images/fridge.jpg";
import tv from "../assets/images/tv.jpg";
import oven from "../assets/images/oven.JPG";
import mobile from "../assets/images/mobile.JPG";
import { ThemeContext } from '../ThemeContext';

function Memberdetails({data}) {

  const value = useContext(ThemeContext);

  return (

    <div className={value.theme === 'bg-amber-100' ? 'bg-amber-400' : 'bg-amber-100'} style={{height:"700px" , width:"500px"}}  >
            <img src='../assets/images/fridge.jpg' width={100} height={100} />
            <h6>{data.designation}</h6>
            <p>{data.designation}</p>
            <button onClick={value.handleTheme}>toggle</button>
    </div>
  );
}

export default Memberdetails