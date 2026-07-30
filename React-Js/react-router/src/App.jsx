
import './App.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
// import Home from './components/Home';
// import About from './components/About';
// import Dashboard from './components/Dashboard';
// import Navbar from './components/Navbar';
import Home from './Assignment-30-07/Home';
import About from './Assignment-30-07/About';
import Contact from './Assignment-30-07/Contact';
import Navigation from './Assignment-30-07/Navigation';
// const router = createBrowserRouter(
//   [
//   {
//     path:'/',
//     element:
//     <div>
//       <Navbar/>
//       <Home/>
//     </div>
//   },
//   {
//     path:'/about',
//     element:
//     <div>
//       <Navbar/>
//       <About/>
//     </div>
//   },
//   {
//     path:'/dashboard',
//     element:
//     <div>
//       <Navbar/>
//       <Dashboard/>
//     </div>
//   }
//    ]
//   );
const router=createBrowserRouter(
  [
    {
      path:'/',
      element:
      <div>
        <Navigation/>
      <Home/>
      </div>
    },
    {
      path:'/about',
      element:
      <div>
        <Navigation/>
      <About/>
      </div>
    },
    {
      path:'/contact',
      element:
       <div>
        <Navigation/>
      <Contact/>
      </div>
    }
]
);
function App() {
  

  return (
    <>
    {/* <RouterProvider router={router}/> */}
    <RouterProvider router={router}/> 
    {/* <Navbar/> */}
    </>
  )
}

export default App
