import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.css";

// fonction pour changer la langue de l'application
function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };
  const languages = [
    { code: "fr", label: "Français" },
    { code: "fr-CA", label: "Français (Canada)" },
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
  ];
  return (
    <div>
      {languages
        .filter((lang) => lang.code !== currentLang)
        .map((lang) => (
          <button
            key={lang.code}
            onClick={() => changeLanguage(lang.code)}
            disabled={lang.code === currentLang}
          >
            {lang.label}
          </button>
        ))}
    </div>
  );
}
export default LanguageSwitcher;
