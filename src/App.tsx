function App() {
  return (
    <div className="flex items-center justify-center h-screen">
      <form className="bg-blue-500">
        <div className="flex gap-3 justify-center">
          <img className="w-6 h-6" src="images/Google.png" alt="logo Google" />
          <h1 className="">Continuer avec google</h1>
        </div>
        <h1 className="text-center">ou</h1>
        <div className="flex flex-col">
          <input type="text" placeholder="Adresse Email" />
          <input type="password" placeholder="Mot de passe" />
        </div>
        <div>
          <button className="items-center cursor-pointer">Se connecter</button>
        </div>
        <div>
          <h1>Utiliser l'authentification unique</h1>
          <h1>Reinitialiser le mot de passe</h1>
          <h1>
            Pas de compte ? <span>Créez-en un</span>
          </h1>
        </div>
      </form>
    </div>
  );
}

export default App;
