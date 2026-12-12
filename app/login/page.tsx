import type { Metadata } from "next";
import { SignIn } from "@/pages/auth/SignIn";

export const metadata: Metadata = {
  title: "Sign in | MuscleBoxPro",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <SignIn />;
}
