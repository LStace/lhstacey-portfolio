// Source - https://stackoverflow.com/a/69683792
// Posted by kca, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-21, License - CC BY-SA 4.0

import { useState } from 'react';
import * as Papa from 'papaparse';

function Projects(){
    const [projCards, setCards] = useState();

    const GenerateCards = (projectData) => {
        var projectString = ""
        projectData.forEach(project => {
            projectString += `<article>
            <h3>${ project.project_title }</h3>
            <p>${ project.date_started } to ${ project.date_ended }</p>
            <p>${ project.desc }</p>
            <p>${ project.role }</p>
            <p>${ project.category }</p>
            <p>${ project.skills }</p>
            </article>`

            if(project.external_page !== ""){
                projectString += `<a target="_blank" href=${project.external_page}>View this project here.</a>`
            }
        });

        setCards(projectString)

    }

    const LoadProjects = () => {
        fetch( './projects.csv' )
            .then( response => response.text() )
            .then( responseText => Papa.parse(responseText, {header: true}))
            .then( projData => GenerateCards(projData.data))

        /*return (
            <div>
                <button onClick={ load }>load</button>
                <h2>text:</h2>
                <pre></pre>
            </div>
        );*/
    }

    LoadProjects();

    return (
        <>
            <h2>Projects</h2>
            <div dangerouslySetInnerHTML={{ __html: projCards }} />  
        </>
    )
}

export default Projects