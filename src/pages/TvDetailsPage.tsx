import { useParams } from "react-router";

const TvDetailsPage = () => {
  const { id } = useParams();
  return <div>{id}</div>;
};

export default TvDetailsPage;
