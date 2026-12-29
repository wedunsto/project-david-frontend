import { createHashRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import HomeScreen from "./screens/homescreen/HomeScreen.jsx";
import YouTubeMusic from "./screens/youtube-music/YouTubeMusic.jsx";
import MyMusic from "./screens/my-music/MyMusic.jsx";
import MyShows from "./screens/my-shows/my-shows.jsx";

const router = createHashRouter([
  { path: "/", element: <HomeScreen />},
  { path: "/youtube-music", element: <YouTubeMusic />},
  { path: "/my-music", element: <MyMusic />},
  { path: "/my-video", element: <MyShows />}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
