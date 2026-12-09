import Link from "next/link";
import DriveImage from "./DriveImage";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SubpageHeroProps {
  title: string;
  subtitle: string;
  breadcrumb?: string;
  breadcrumbs?: BreadcrumbItem[];
  imageUrl: string;
}

export default function SubpageHero({
  title,
  subtitle,
  breadcrumb,
  breadcrumbs,
  imageUrl,
}: SubpageHeroProps) {
  const trail: BreadcrumbItem[] =
    breadcrumbs && breadcrumbs.length > 0
      ? breadcrumbs
      : breadcrumb
      ? [{ label: breadcrumb }]
      : [];

  return (
    <section className="bg-dark text-light relative jarallax">
      <DriveImage
        src={imageUrl || "/images/background/2.webp"}
        alt={title}
        width={1800}
        priority
        className="jarallax-img"
      />
      <div className="container relative z-2">
        <div className="row gy-4 gx-5 align-items-center">
          <div className="col-md-8">
            <div className="spacer-double sm-hide" />
            <h1 className="mb-3 wow fadeInUp" data-wow-delay=".2s">
              {title}
            </h1>
            <ul className="crumb wow fadeInUp">
              <li>
                <Link href="/">Home</Link>
              </li>
              {trail.map((item, idx) => {
                const isLast = idx === trail.length - 1;
                return (
                  <li key={`${item.label}-${idx}`} className={isLast ? "active" : undefined}>
                    {item.href && !isLast ? <Link href={item.href}>{item.label}</Link> : item.label}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="col-md-4">
            <p className="mb-0 wow fadeInRight" data-wow-delay=".2s">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
      <div className="gradient-edge-bottom h-50 op-6" />
      <div className="sw-overlay op-5" />
    </section>
  );
}
