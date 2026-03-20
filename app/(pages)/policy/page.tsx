import Link from "next/link";

export default async function Page() {
  return (
    <div className="flex flex-col gap-3 pb-16">
      <h1 className="text-4xl">Policy</h1>
      <p>
        I run this shop as a side project right now so please be patient with
        me. If you have any questions that are not covered here you can email
        hello@gubbins.studio.
      </p>

      <h2 className="mt-6">Payment</h2>
      <p>
        I use Stripe to process all my payments. Whatever they accept I will
        accept too.
      </p>
      <p>All the prices on here are in British Pounds (GBP).</p>

      <h2 className="mt-6">Delivery</h2>
      <p>I typically post items out within 72 hours of payment.</p>
      <p className="">
        All order are shipped from the United Kingdom. Delivery times depend on
        where your goodies are sent:
        <ul className="list-disc pl-5 my-2">
          <li>
            United Kingdom: <b>2-4 days</b>
          </li>
          <li>
            In the EU: <b>3-5 days</b>
          </li>
          <li>
            Everywhere else: <b>5-12 days</b>
          </li>
        </ul>
        If you need something quickly please make sure you order in good time,
        or send me a nudge!
      </p>

      <h2 className="mt-6">Returns</h2>
      <p>
        All sales are final. Goods damaged during transit will not be refunded
        or replaced. Although I will share the tracking code that I get, if your
        order gets lost in the post there is nothing I can do about it.
      </p>
    </div>
  );
}
