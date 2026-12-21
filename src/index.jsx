import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Profile from './Profile'
import Projects from './Projects'
import './index.css'

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Profile />
        <hr></hr>
        <Projects />
    </StrictMode>
)