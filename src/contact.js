import emailjs from "@emailjs/browser";

const sonSucces = new Audio("./src/assets/gd_achievement_sfx.mp3");
const sonErreur = new Audio("./src/assets/access_denied.mp3");

const formulaire = document.querySelector("#formulaire-contact");
console.log("Formulaire détecté :", formulaire);

if (formulaire) {
  // Initialisation
  emailjs.init({ publicKey: "jC4Gw4gxHRIWAVsb4" });

  const SERVICE_ID = "service_b5t8aej";
  const TEMPLATE_ID = "template_7t73j2l";

  const bouton = formulaire.querySelector("button[type='submit']");

  const popup = document.querySelector("#popup-contact");
  const popupErreur = document.querySelector("#popup-erreur");

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault(); // évite le rechargement de la page
    bouton.disabled = true; // évite les envois en double

    const templateParams = {
      mon_sujet: formulaire.sujet.value, // <input name="sujet">
      mon_message: formulaire.message.value, // <textarea name="message">
      email: formulaire.courriel.value, // <input name="courriel">
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        // ✅ Succès
        console.log("Courriel envoyé avec succès !");
        formulaire.reset();
        popup.showModal();
        sonSucces.currentTime = 0;
        sonSucces.play();
      })
      .catch((erreur) => {
        // ❌ Erreur
        console.log("Erreur EmailJS :", erreur);
        popupErreur.showModal();
        sonErreur.currentTime = 0;
        sonErreur.play();
      })
      .finally(() => {
        bouton.disabled = false;
      });
  });
}
