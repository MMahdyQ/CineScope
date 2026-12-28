import Header from "./components/Header";
import HomePage from "./pages/HomePage";

const App = () => {
  return (
    <div className="w-full flex flex-col justify-center gap-10 pt-9 pb-14 px-18">
      <Header />
      <HomePage />
    </div>
  );
};

export default App;
