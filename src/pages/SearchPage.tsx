import { useSearchParams } from "react-router";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("q");
  return (
    <div>
      <p className="text-white">{searchTerm}</p>
    </div>
  );
};

export default SearchPage;
