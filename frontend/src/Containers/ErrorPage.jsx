import MainNavigation from "../components/UIElements/MainNavigation";

const ErrorPage = () => {
  return (
    <>
      <MainNavigation />
      <main className="error-page">
        <h1>Une erreur est survenue</h1>
        <p>La page que vous cherchez est introuvable.</p>
      </main>
    </>
  );
};

export default ErrorPage;
