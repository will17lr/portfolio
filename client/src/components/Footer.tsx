export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-gray-400 py-8">
      <div className="container text-center text-small">
        <p>
          © {currentYear} Wilfried VOGLER - Développeur Full Stack Web & Mobile.
          Tous droits réservés.
        </p>
        <p className="mt-2">
          Créé avec React, Tailwind CSS et passion pour le code propre.
        </p>
      </div>
    </footer>
  );
}
