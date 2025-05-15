import "./Card.css";

// Card.jsx est réutilisé dans plusieurs composants
// comme AnimeCard, AnimeList, AnimeForm, etc.
const Card = (props) => {
  return (
    <div className={`card ${props.className}`} style={props.style}>
      {props.children}
    </div>
  );
};

export default Card;
