
import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getTokenData() {
  const cookieStore = await cookies();

  const sessionToken =
    cookieStore.get("next-auth.session-token")?.value ||
    cookieStore.get("__Secure-next-auth.session-token")?.value;

  if (!sessionToken) {
    console.log("NextAuth Cookie Not Found");
    return null;
  }

  const decodedToken = await decode({
    secret: process.env.NEXTAUTH_SECRET!,
    token: sessionToken,
  });

  const apiToken = decodedToken?.apiToken;

  return typeof apiToken === "string" ? apiToken : null;
}
