import React, { useState } from 'react'
import { Mail } from 'lucide-react'
import { toast } from "react-toastify";


function Contactus() {
      const [data,setData] = useState({})
  
  const [error, setError] = useState({})
  const [form, setForm] = useState({
    fullname: '',
    email: '',
    password: '',
    gender: '',
    skill: '',
    country: '',
    address: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const tempErrors = {}

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

    if (form.fullname.length < 0 || form.fullname.length < 3) {
      tempErrors.fullname = 'Enter valid name';
    }
    if (!regex.test(form.email)) {
      tempErrors.email = 'Enter a valid email';
    } else if (!form.email) {
      tempErrors.email = 'Email is required';
    }
    if (!passwordRegex.test(form.password)) {
      tempErrors.password = 'Password must be 8+ chars, include uppercase, lowercase, number & special char';
    }
    if (!form.address) {
      tempErrors.address = 'Enter the address'
    }
    if (!form.country) {
      tempErrors.country = 'Enter the country'
    }
    setError(tempErrors);
    const isValid = validate();
    if (!isValid) return;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate) {
      return false
    }
     setFormdata([...formdata,data])
    setData({fullname:'',age:'',gender:'',email : '',country:'',skill:''})
    const showMsg = () => {
      toast.success('Data saved successfully')
    }
    return true
  }

  return (
    <div>
      <h1><Mail size={40} />Contact Us</h1>
      <p> Welcome Contat us . Kindly fill the form</p>
      <form onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input type='text' name='fullname' value={form.fullname} onChange={handleChange} /><br /><br />
        {error.fullname && <p style={{ color: 'red' }}>{error.fullname}</p>}


        <label>Email</label>
        <input type='email' name='email' value={form.email} onChange={handleChange} /><br /><br />
        {error.email && <p style={{ color: 'red' }}>{error.email}</p>}

        <label>Password</label>
        <input type='password' name='password' value={form.password} onChange={handleChange} />
        <br /><br />
        {error.password && <p style={{ color: 'red' }}>{error.password}</p>}

        <input type='radio' name='gender' value={form.gender} onChange={handleChange} />Male
        <input type='radio' name='gender' value={form.gender} onChange={handleChange} />Female
        <br /><br />
        {error.gender && <p style={{ color: 'red' }}>{error.gender}</p>}

        <input type='checkbox' name='skill' value={form.skill} onChange={handleChange} />React
        <input type='checkbox' name='skill' value={form.skill} onChange={handleChange} />Mongo DB
        <input type='checkbox' name='skill' value={form.skill} onChange={handleChange} />Node
        <input type='checkbox' name='skill' value={form.skill} onChange={handleChange} />Express
        <br /><br />
        {error.skill && <p style={{ color: 'red' }}>{error.skill}</p>}

        <label>Country</label>
        <select name='country' value={form.country} onChange={handleChange} >
          <option value='India'>India</option>
          <option value='Thailand'>Thailand</option>
          <option value='Germany'>Germany</option>
          <option value='China'>China</option>
        </select>
        <br /><br />
        {error.country && <p style={{ color: 'red' }}>{error.country}</p>}

        <label>Address</label>
        <textarea name='address' value={form.address} onChange={handleChange}></textarea>
        <br /><br />
        {error.address && <p style={{ color: 'red' }}>{error.address}</p>}

        <button onClick={validate}>Submit</button>
      </form>
    </div>
  )
}

export default Contactus