
"use server";

export async function userRegister(data: any) {
  try {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const payload = await response.json();

    if (!response.ok) {
      console.error("Register API error:", payload);
    }

    return payload;
  } catch (error) {
    console.error("Register error:", error);
    return null;
  }
}
