// Quand la page se charge
window.addEventListener("load", function() {
  // Créer une boîte de bienvenue
  const message = document.createElement("div");
  message.textContent = "👋 Bienvenue sur le CV de Ndiendé Mbacké Gning !";
  message.style.position = "fixed";
  message.style.top = "30%";
  message.style.left = "50%";
  message.style.transform = "translate(-50%, -50%)";
  message.style.backgroundColor = "#222";
  message.style.color = "white";
  message.style.padding = "20px 40px";
  message.style.borderRadius = "10px";
  message.style.fontSize = "18px";
  message.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
  message.style.zIndex = "1000";
  message.style.opacity = "0";
  message.style.transition = "opacity 1s ease";

  document.body.appendChild(message);

  // Faire apparaître le message
  setTimeout(() => {
    message.style.opacity = "1";
  }, 200);

  // Le faire disparaître après 3 secondes
  setTimeout(() => {
    message.style.opacity = "0";
    setTimeout(() => message.remove(), 1000);
  }, 3000);

  // Afficher la date de mise à jour
  const dateElement = document.getElementById("update-date");
  if (dateElement) {
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = "Dernière mise à jour : " + today.toLocaleDateString('fr-FR', options);
  }
});