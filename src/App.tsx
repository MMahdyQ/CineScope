import { useEffect } from "react";
import { getPopular } from "./api/tmdb";

const App = () => {
  useEffect(() => {
    const get = async () => {
      try {
        const call = await getPopular();
        console.log(call);
      } catch (error) {
        console.error(error);
      }
    };
    get();
  }, []);
  return <div></div>;
};

export default App;
