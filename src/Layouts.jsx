import React from 'react'
import ProductList from './components/ProductList'
import Counter from './components/Counter'
import Form from './components/Form'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {ToastContainer} from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";
import Multipageapp from './components/Multipageapp'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Fetchapi from './components/Fetchapi';
import Member from './components/Member';
import ThemeProvider from './ThemeProvider';
import Timers from './components/Timers';
import Reduxcounter from './components/Reduxcounter';
import { Provider } from "react-redux";
import { store } from "./redux/store";   


function Layouts() {
  return (
    <div>
      <ThemeProvider>
        <ProductList />
        <Counter/>
        <Form/>
        
        <BrowserRouter>
        <Multipageapp />
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact-us" element={<Contact />} />
        </Routes>
        </BrowserRouter>
        <ToastContainer />

        {/* Day 6  */}
        <Fetchapi/>
        <Member />
        </ThemeProvider>
        <Timers />

        {/* Day : 7 Redux counter */}
<Provider store={store}>
  <Reduxcounter />
</Provider>







       
    </div>
  )
}

export default Layouts