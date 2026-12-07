import { skillsUniverse } from "@/data/site";

export default function SkillsPage() {
  return (
    <section className="pt-12 pb-12">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="section-index">Skills</h2>
        <h1 className="section-title">HR & Recruitment Skills</h1>

        <div className="grid gap-6 md:grid-cols-2">
          {skillsUniverse.map((section) => (
            <div key={section.label} className="space-y-4">
              <h3 className="font-medium text-accent mb-2">{section.label}</h3>
              <ul className="list-disc list-inside text-foreground">
                {section.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
