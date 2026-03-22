import { redirect } from "next/navigation";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  if (!session_id) redirect("/");

  return (
    <main>
      <h1>Thanks for your order!</h1>
      <p>Your order has been confirmed.</p>
    </main>
  );
}
