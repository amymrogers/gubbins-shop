import Image from "next/image";
import { twMerge } from "tailwind-merge";

export default async function Page() {
  return (
    <div className="w-full flex flex-col md:grid md:grid-cols-3 gap-12 pb-16">
      {/* image */}
      <div className="overflow-hidden aspect-5/6 bg-surface rounded-lg border-2 border-border-dark">
        <Image
          className={twMerge(
            "w-full h-full object-cover transition-all duration-300 ease-out group-hover:scale-105 group-hover:brightness-110",
          )}
          src="/amy.jpeg"
          alt="Amy stands in front of a claw machine and a sign with her Notion portrait on. She is smiling at the camera."
          width={800}
          height={600}
          loading="eager"
        />
      </div>
      {/* paragraphs */}
      <div className="order-first md:order-last flex flex-col gap-3 md:col-span-2">
        <h1>Hello!</h1>
        <p>I am Amy, and Gubbins is my little creative studio.</p>
        <p>
          In the past this was a consultancy, helping people with no-code
          solutions, and I was one of only a handful of certified Notion
          partners in the UK. If you came here looking for that and are
          disappointed to find I no longer do that, I am sorry.
        </p>
        <p>
          Since I started working as a full-time design engineer, I no longer
          have the time to run Gubbins as a full business. However I still have
          the domain and Gubbins is such a <i>cute</i> name, so I have now
          repurposed this into a very general creative studio!
        </p>
        <p>
          Here you will mostly find things I have already made, both physically
          and digitally. I can also create custom items depending on my time and
          your budget, just email me at hello@gubbins.studio and we can work
          something out!
        </p>
      </div>
    </div>
  );
}
