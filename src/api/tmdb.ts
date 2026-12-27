const url = import.meta.env.VITE_BASE_URL;
const token = import.meta.env.VITE_ACCESS_TOKEN;

export const getPopular = async () => {
  try {
    const res = await fetch(`${url}/movie/popular`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) throw new Error("can not access to server");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error: ", error);
    throw error;
  }
};
