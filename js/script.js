function verBiografia(botao) {
    const bio = botao.nextElementSibling;
    bio.style.display = bio.style.display === 'block' ? 'none' : 'block';
    botao.textContent = bio.style.display === 'block' ? 'Ocultar Biografia' : 'Ver Biografia';
  }