// Archivo JavaScript para manejar interacciones en el portafolio

// Función para cargar proyectos desde el archivo JSON
async function loadProjects() {
    try {
        const response = await fetch('projects/proyectos.json');
        const projects = await response.json();
        displayProjects(projects);
    } catch (error) {
        console.error('Error al cargar los proyectos:', error);
    }
}

// Función para mostrar los proyectos en la página
function displayProjects(projects) {
    const projectsContainer = document.getElementById('projects-container');
    projectsContainer.innerHTML = '';

    projects.forEach(project => {
        const projectElement = document.createElement('div');
        projectElement.classList.add('project');

        projectElement.innerHTML = `
            <img src="${project.image}" alt="${project.title}">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="${project.link}" target="_blank">Ver Proyecto</a>
        `;

        // Agregar efectos de transición al pasar el mouse
        projectElement.addEventListener('mouseenter', () => {
            projectElement.classList.add('hover');
        });

        projectElement.addEventListener('mouseleave', () => {
            projectElement.classList.remove('hover');
        });

        projectsContainer.appendChild(projectElement);
    });
}

// Inicializar la carga de proyectos al cargar la página
document.addEventListener('DOMContentLoaded', loadProjects);
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.proyectos-container');
    const usuarioGitHub = 'JesusFelipeA'; // Cambia esto por tu usuario

    fetch(`https://api.github.com/users/${usuarioGitHub}/repos`)
        .then(res => res.json())
        .then(repos => {
            repos.forEach(repo => {
                const card = document.createElement('div');
                card.className = 'proyecto-card';
                // Imagen alusiva usando Unsplash Source con el nombre del repo como búsqueda
                const imgUrl = `https://source.unsplash.com/400x200/?${encodeURIComponent(repo.name)}`;
                card.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${repo.description || 'Sin descripción'}</p>
        <a href="${repo.html_url}" target="_blank">Ver en GitHub</a>
    `;
                container.appendChild(card);

                // Animación de entrada
                setTimeout(() => {
                    card.classList.add('visible');
                }, 100);
            });
        });
});