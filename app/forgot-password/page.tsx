import type { Metadata } from "next";
import { ForgotPassword } from "@/pages/auth/SignIn";

export const metadata: Metadata = {
  title: "Forgot password | MuscleBoxPro",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ForgotPassword />;
}
