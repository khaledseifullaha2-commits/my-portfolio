import { site, about } from "@/data/site";

export default function AboutPage() {
  return (
    <section className="pt-12 pb-12">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="section-index">Profile</h2>
        <h1 className="section-title">{site.name}</h1>
        <p className="repro font-large text-foreground leading-relax mb-6">
          {about.paragraphs[0]}
        </p>
        <p className="mb-6">{about.paragraphs[1]}</p>
        <p>{about.paragraphs[2]}</p>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 mt-8">
          {about.highlights.map((h, i) => (
            <div key={i} className="flex items-start">
              <span className="icon text-accent text-2xl mb-1 flex-shrink-0">{h.icon}</span>
              <div>
                <h3 className="font-medium">{h.title}</h3>
                <p className="text-sm text-muted">{h.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
