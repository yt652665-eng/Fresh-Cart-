export default async function CategoryApi() {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/categories",
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch categories");
    }

    const payload = await res.json();

    console.log("Categories Count:", payload.results);
    console.log("Categories:", payload.data);

    return payload.data;
  } catch (error) {
    console.log(error);
    return [];
  }
}