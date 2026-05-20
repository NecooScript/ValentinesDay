// Redirecionamentos baseados nos cliques
function goToYes() {
    console.log("Clicou no SIM"); // Para debug
    window.location.href = "pageYes.html";
}

function goToNo(currentPage) {
    console.log("Clicou no NÃO - Página:", currentPage); // Para debug
    switch(currentPage) {
        case 1:
            window.location.href = "page2.html";
            break;
        case 2:
            window.location.href = "page3.html";
            break;
        case 4:
            window.location.href = "pageJumpscare.html";
            break;
        default:
            window.location.href = "page2.html";
    }
}

function goToDots() {
    console.log("Clicou nos ..."); // Para debug
    window.location.href = "page4.html";
}

// Rick Roll
function goToRickRoll() {
    console.log("Clicou no mini não - Rick Roll!"); // Para debug
    window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
}

// Efeitos de suspense
document.addEventListener('mouseover', function(e) {
    if (e.target.classList.contains('btn-no') || e.target.classList.contains('btn-no-small')) {
        e.target.style.transform = 'scale(0.95)';
    }
});

document.addEventListener('mouseout', function(e) {
    if (e.target.classList.contains('btn-no') || e.target.classList.contains('btn-no-small')) {
        e.target.style.transform = 'scale(1)';
    }
});

// Mensagem secreta no console
console.log('%c💝 Escolha sábiamente... 💝', 'color: red; font-size: 20px; font-weight: bold;');
console.log('%cCuidado com o mini botão...', 'color: darkred; font-size: 16px;');