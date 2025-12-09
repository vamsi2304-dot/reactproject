import logo from './logo.svg';
import './App.css';
import Nav from './compo/Nav';
import Login from './compo/Login'
import Electric from './compo/Electric';
import Mobile from './compo/Mobile';
// import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Users from './compo/Users';
import More from './compo/More';
import Error from './compo/Error';
import Control from './compo/Control';
import Uncontrolledform from './compo/Uncontrolledform';
import Student from './compo/Student';
import Props from './compo/Props';
import Message from './compo/Message';
import Errors from './compo/Errors'
import Product from './compo/Product';
import { createContext } from 'react';
import Counter from './compo/Counter';
import Bootstrap from './compo/Bootstrap';
import Fetch from './compo/Fetch';






export let creat=createContext();


function App() {
  let data="ravi";
  const student={name:'vamsi',age:'22',mobile:'4684547'}
  return (
    <div className="App">
      <Fetch/>
      {/* <Bootstrap/> */}
      {/* <Counter/> */}
      {/* <Product/> */}
      {/* <Errors>
      <Message name={data} />
      </Errors> */}
      {/* <Uncontrolledform/> */}
      {/* <Student/> */}
      {/* <creat.Provider value={student}>
    
      <Props/>
      </creat.Provider> */}
      {/* <BrowserRouter>
      <Nav/>
      <Routes>
        <Route path="/products" element={<Login/>} >
        <Route index element={<Mobile/>}/>
        <Route path="electric" element={<Electric/>}/>
        <Route path="mobile" element={<Mobile/>}/>

        </Route>
        <Route path="/user" element={<Users/>}/>
        <Route path="/user/:id" element={<More/>}/>
        <Route path="/*" element={<Error/>}/>
      </Routes>
      </BrowserRouter> */}
      {/* <Control/> */}
    </div>
  );
}

export default App;
