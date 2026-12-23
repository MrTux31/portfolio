/* Formulaire de contact (préparation de mail / copie rapide — aucun envoi serveur requis) */

export function initContact() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const copyBtn = document.getElementById('copy-message-btn');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = readFormData(form);
    if (!validate(data, feedback)) return;

    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(
      `Bonjour Quentin,\n\n${data.message}\n\n— ${data.name} (${data.email})`
    );

    feedback.className = 'form-feedback is-success';
    feedback.hidden = false;
    feedback.textContent =
      'Message prêt : votre client mail va s’ouvrir. (Pour envoyer directement depuis le site, vous pouvez aussi copier le message ci-dessous.)';

    // L'adresse email personnelle n'est pas fournie dans les PDF : on ouvre un brouillon mailto prêt à compléter.
    const mailto = `mailto:?subject=${subject}&body=${body}`;
    window.location.href = mailto;
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const data = readFormData(form);
      if (!validate(data, feedback)) return;

      const text = `Objet : ${data.subject}\nDe : ${data.name} <${data.email}>\n\n${data.message}`;
      try {
        await navigator.clipboard.writeText(text);
        feedback.className = 'form-feedback is-success';
        feedback.hidden = false;
        feedback.textContent = 'Message copié dans le presse-papiers.';
      } catch {
        feedback.className = 'form-feedback is-error';
        feedback.hidden = false;
        feedback.textContent = 'Impossible de copier automatiquement. Sélectionnez le texte manuellement.';
      }
    });
  }
}

function readFormData(form) {
  const fd = new FormData(form);
  return {
    name: String(fd.get('name') || '').trim(),
    email: String(fd.get('email') || '').trim(),
    subject: String(fd.get('subject') || '').trim(),
    message: String(fd.get('message') || '').trim()
  };
}

function validate(data, feedback) {
  if (!data.name || !data.email || !data.subject || !data.message) {
    feedback.className = 'form-feedback is-error';
    feedback.hidden = false;
    feedback.textContent = 'Veuillez renseigner tous les champs avant de continuer.';
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    feedback.className = 'form-feedback is-error';
    feedback.hidden = false;
    feedback.textContent = 'Veuillez saisir une adresse e-mail valide.';
    return false;
  }
  return true;
}
