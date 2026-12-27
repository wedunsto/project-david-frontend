import { createHashRouter, Link, Outlet } from "react-router";
import { RouterProvider } from "react-router/dom";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import HomeScreen from "./screens/homescreen/HomeScreen.jsx";
import YouTubeMusic from "./screens/youtube-music/YouTubeMusic.jsx";

const router = createHashRouter([
  { path: "/", element: <HomeScreen />},
  { path: "/youtube-music", element: <YouTubeMusic />}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
