import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { serviceHref, services } from "@/config/services";

// Links the hub to the services, leading with the featured (most profitable)
// ones, so local visitors move on towards a quote.
export function AreasServices() {
  const featured = services.filter((service) => service.featured);

  return (
    <section aria-labelledby="areas-services-heading" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-site grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-12 lg:gap-8 lg:px-16">
        <div className="lg:col-span-5">
          <h2
            id="areas-services-heading"
            className="text-[clamp(2rem,1.4rem+2vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.02em]"
          >
            Cleaning services across our areas
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-[1.6]">
            From regular home cleans and Airbnb turnovers to end of lease and
            commercial work. Tell us what you need and where, and we&apos;ll
            confirm the details in your free quote.
          </p>
          <Link
            href="/services"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-action underline-offset-4 hover:underline"
          >
            See all services
            <ArrowIcon className="size-4" />
          </Link>
        </div>

        <ul className="border-b border-primary/10 lg:col-span-6 lg:col-start-7">
          {featured.map((service) => (
            <li key={service.slug} className="border-t border-primary/10">
              <Link href={serviceHref(service.slug)} className="group flex items-start gap-6 py-7">
                <span className="flex-1">
                  <span className="block font-display text-2xl font-bold text-primary transition-colors group-hover:text-action">
                    {service.name}
                  </span>
                  <span className="mt-2 block leading-[1.6]">{service.summary}</span>
                </span>
                <ArrowIcon className="mt-2 size-5 shrink-0 text-action transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
