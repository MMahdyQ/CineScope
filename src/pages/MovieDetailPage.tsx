import { useParams } from "react-router";

const MovieDetailPage = () => {
  const { id } = useParams();
  return <div className="text-white">{id}</div>;
};

export default MovieDetailPage;
