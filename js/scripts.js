$(function()
{
    
});

// Función opcional para manejar el hash si la página se carga con un anclaje
function manejarAnclajeInicial()
{
    if (window.location.hash)
    {
        // Usa setTimeout para dar tiempo al navegador a renderizar el contenido inyectado
        setTimeout(() =>
        {
            const hash = window.location.hash;
            const target = document.querySelector(hash);
            if (target)
            {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    }
}