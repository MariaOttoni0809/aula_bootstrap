const projects = [
    {id: "p01",
     tittle: "Daryl Dixon",
     image: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/80717dd1-e2d2-49db-83dc-e49ce85f764d/dg8qgg0-5e8e0866-8102-42ad-9aea-d51cd6a3cec3.png/v1/fill/w_600,h_600/the_walking_dead_daryl_dixon_tv_series_2023_folder_by_ivors_dg8qgg0-fullview.png",
     descripton: "Meu marido 1",
     url: "../projects/projeto01/index.html"
    }   
]

function openProject(url){
    const iframe = document.getElementById("project-iframe");

    if(!iframe) return;

    iframe.src = url || "";

    iframe.scrollIntoView({behavior: "smooth", block: "start"});
}

function createProjectCard(p){
    const card = document.createElement("article");

    card.className = "image-card";
    card.setAttribute("data-project-id", p.id);
    card.setAttribute("tabidex", "0");

    card.innerHTML = `
    <h2>${p.tittle}</h2>
    <img src="${p.image}" alt="${p.tittle}"/>
    <h3>${p.descripton}</h3>
    `;

    card.addEventListener("click", () => openProject(p.url));

    return card;
}

function renderProjects(list){
    const grid = document.getElementById("cards");
    if(!grid) return;

    grid.innerHTML = "";

    for(let i = 0; i < list.length; i++){ 
        grid.appendChild(createProjectCard(list[i]));  
    }
}

document.addEventListener("DOMContentLoaded", () =>{
    renderProjects(projects);
});

document.getElementById("close-iframe").addEventListener("click", () =>{
 window.location.href="#project";


})