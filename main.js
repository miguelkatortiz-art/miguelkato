// Inicialización optimizada - remover clase container inmediatamente
document.addEventListener('DOMContentLoaded', function() {
  document.body.classList.remove("container");
});

// Fallback para navegadores antiguos
onload = () => {
  document.body.classList.remove("container");
};