import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Profile from './Profile'
import Projects from './Projects'
import './index.css'
import '@fontsource/permanent-marker';
import '@fontsource/lacquer';

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Profile />
        <div class="seperator"></div>
        <Projects />
    </StrictMode>
)