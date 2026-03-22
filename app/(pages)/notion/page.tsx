import { getLemonSqueezyProducts } from "@/lib/lemonsqueezy";
import Image from "next/image";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

export default async function Page() {
  const products = await getLemonSqueezyProducts();

  return (
    <>
      <p className="text-fg mb-8">
        Templates I made in Notion. I no longer update these. They are free to
        download but if you use, but if you use and enjoy them there is an
        option to pay what you like.
      </p>
      <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <Link
            target="_blank"
            key={product.name}
            href={product.buyNowUrl}
            className="group flex flex-col items-center gap-2"
          >
            {/* image and quick-add button */}
            <div className="relative w-full">
              <div className="overflow-hidden aspect-8/6 bg-surface rounded-lg border-2 border-border-dark">
                <Image
                  src={product.thumbnailUrl}
                  className={twMerge(
                    "w-full h-full object-cover transition-all duration-300 ease-out group-hover:scale-105",
                  )}
                  loading="eager"
                  alt={product.name}
                  width={400}
                  height={400}
                />
              </div>
            </div>

            {/* title and price */}
            <div className="w-full flex justify-between items-start">
              <div className="flex-1 flex flex-col">
                <span className="text-sm text-fg-muted">{product.name}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
