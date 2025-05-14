import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./AnimeForm.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function AnimeForm({ onSaveAnime, animes = [] }) {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [enteredValues, setEnteredValues] = useState({
    title: "",
    studio: "",
    year: "",
    episodes: "",
    imageUrl: "",
    rating: "",
    synopsis: "",
  });

  useEffect(() => {
    if (id && animes.length > 0) {
      const existingAnime = animes.find((anime) => anime.id === id);
      if (existingAnime) {
        setEnteredValues({
          title: existingAnime.title || "",
          studio: existingAnime.studio || "",
          year: existingAnime.year || "",
          episodes: existingAnime.episodes || "",
          imageUrl: existingAnime.imageUrl || "",
          rating: existingAnime.rating || "",
          synopsis: existingAnime.synopsis || "",
        });
      }
    }
  }, [id, animes]);

  const handleInputChange = (identifier, value) => {
    setEnteredValues((prevValues) => ({
      ...prevValues,
      [identifier]:
        identifier === "rating" ||
        identifier === "year" ||
        identifier === "episodes"
          ? Number(value)
          : value,
    }));
  };

  const animeSubmitHandler = (event) => {
    event.preventDefault();
    const animeData = {
      ...enteredValues,
    };
    onSaveAnime(animeData);
  };

  return (
    <form onSubmit={animeSubmitHandler} className="anime-form">
      <div className="control-row">
        <div className="control">
          <label htmlFor="title">{t("title")}</label>
          <input
            id="title"
            type="text"
            name="title"
            placeholder={t("title_placeholder")}
            onChange={(e) => handleInputChange("title", e.target.value)}
            value={enteredValues.title}
            required
          />
        </div>

        <div className="control">
          <label htmlFor="studio">{t("studio")}</label>
          <input
            id="studio"
            type="text"
            name="studio"
            onChange={(e) => handleInputChange("studio", e.target.value)}
            value={enteredValues.studio}
            required
          />
        </div>

        <div className="control">
          <label htmlFor="year">{t("year")}</label>
          <input
            id="year"
            type="number"
            name="year"
            onChange={(e) => handleInputChange("year", e.target.value)}
            value={enteredValues.year}
            required
          />
        </div>

        <div className="control">
          <label htmlFor="episodes">{t("episodes")}</label>
          <input
            id="episodes"
            type="number"
            name="episodes"
            onChange={(e) => handleInputChange("episodes", e.target.value)}
            value={enteredValues.episodes}
            required
          />
        </div>

        <div className="control">
          <label htmlFor="rating">{t("rating")}</label>
          <input
            id="rating"
            type="number"
            step="0.1"
            name="rating"
            min="0"
            max="5"
            onChange={(e) => handleInputChange("rating", e.target.value)}
            value={enteredValues.rating}
            required
          />
        </div>

        <div className="control">
          <label htmlFor="imageUrl">{t("image_url")}</label>
          <input
            id="imageUrl"
            type="url"
            name="imageUrl"
            onChange={(e) => handleInputChange("imageUrl", e.target.value)}
            value={enteredValues.imageUrl}
            required
          />
        </div>

        <div className="control">
          <label htmlFor="synopsis">{t("synopsis")}</label>
          <textarea
            id="synopsis"
            name="synopsis"
            rows="4"
            placeholder={t("synopsis_placeholder")}
            onChange={(e) => handleInputChange("synopsis", e.target.value)}
            value={enteredValues.synopsis}
            required
          />
        </div>
      </div>

      <p className="form-actions">
        <button className="button" type="submit">
          {id ? t("edit") : t("add")}
        </button>
        <button
          type="button"
          className="button button--cancel"
          onClick={() => navigate("/animes")}
        >
          {t("cancel")}
        </button>
      </p>
    </form>
  );
}
