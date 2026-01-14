import React, { useState } from 'react'

function Form() {
    const [data,setData] = useState({})
    const [formdata,setFormdata] = useState([])

const inputChange = (e) => { 
setData({...data, [e.target.name]:e.target.value})
}

const handleSubmit = (e) => {

    e.preventDefault();
    setFormdata([...formdata,data])
    setData({name:'',age:'',phone:''})
}
console.log(formdata);

  return (
    <div>
        <form  onSubmit={handleSubmit}>
            <label>Name</label>
            <input name='name' type='text' onChange={inputChange} value={data.name} />
            <label htmlFor="">Age</label>
            <input name='age' type='number' onChange={inputChange} value={data.age} />
            <label >Phone</label>
            <input name='phone' type='text' onChange={inputChange} value={data.phone}/>
            <button>Submit</button>
        </form>
        
        {formdata.map((frm,index) => (
            <div key={index}>
            <p>{frm.name}</p>
            </div>
            
        ))}
    </div>
  )
}

export default Form