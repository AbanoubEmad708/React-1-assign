import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './Pages/Layout/Layout'
import Home from './Pages/Home/Home'
import Blog from './Pages/Blog/Blog'
import About from './Pages/About/About'
import Notfound from './Components/Notfound/Notfound'
import Articles from './Pages/Blog/Articles'
import Portrait from './Pages/Blog/Portrait'
import Nature from './Pages/Blog/Nature'
function App() {
  const Router = createBrowserRouter([
    {path: '/', element: <Layout />, children: [
        { index: true, element: <Home /> },
        {path: '/blog', element: <Blog />, children: [
            { path: '/blog', element: <Articles /> },
            { path: '/blog/portrait', element: <Portrait /> },
            { path: '/blog/nature', element: <Nature /> }
          ]
        },
        { path: '/about', element: <About /> },
      ]
    },
    {path: '*', element: <Notfound /> }    
  ])
return (
  <RouterProvider router={Router} />
)
}

export default App

