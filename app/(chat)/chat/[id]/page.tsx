import { redirect } from "next/navigation";

export default async function Page({ params }: { params: any }) {
  // TODO: currently redirecting to homepage
  redirect("/");
}