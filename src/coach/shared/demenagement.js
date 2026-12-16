// ========================================================================
// Changement d'adresse : bandeau affiché seulement quand l'application est ouverte à l'ancienne adresse.
// Sans compte, les équipes et les matchs sont gardés sur l'appareil, liés à l'adresse : le bandeau
// invite à créer un compte avant de passer à la nouvelle. Le bandeau est dans index.html (#demenagement).
// ========================================================================

export const ANCIEN_HOTE = 'massimedj.github.io';
export const NOUVELLE_ADRESSE = 'https://coach.volley.yakaplay.fr/';

/** Affiche (ancienne adresse) ou cache le bandeau, avec le message adapté à la connexion. */
export function afficherDemenagement(estConnecte, hote = window.location.hostname) {
    // Nouvelle adresse, sans compte et rien sur l'appareil : rappeler où sont les anciennes données.
    const rappelUtile = hote === new URL(NOUVELLE_ADRESSE).hostname && !estConnecte && !localStorage.getItem('volleyAppData');
    document.getElementById('ancienne-adresse')?.classList.toggle('hidden', !rappelUtile);

    const bandeau = document.getElementById('demenagement');
    if (!bandeau) return;

    bandeau.classList.toggle('hidden', hote !== ANCIEN_HOTE);
    document.getElementById('demenagement-texte').textContent = estConnecte
        ? 'Connectez-vous avec le même compte, tout y est.'
        : 'Pour emporter vos équipes et vos matchs, créez un compte ici (ou connectez-vous) avant de changer d\'adresse. Si vous avez déjà un compte, ses données remplacent celles de cet appareil.';
    document.getElementById('demenagement-compte').classList.toggle('hidden', estConnecte);
    document.getElementById('demenagement-lien').href = NOUVELLE_ADRESSE;
}
