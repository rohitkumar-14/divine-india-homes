import type { SiteContent } from "@/lib/types";

interface ExecutionSequenceSectionProps {
  steps: SiteContent["executionSequence"];
}

function getFaClass(iconName: string) {
  switch (iconName) {
    case "comments":
      return "fas fa-comments fa-2x";
    case "ruler":
      return "fas fa-pencil-ruler fa-2x";
    case "tools":
      return "fas fa-tools fa-2x";
    case "home":
      return "fas fa-home fa-2x";
    default:
      return "fas fa-compass fa-2x";
  }
}

export default function ExecutionSequenceSection({ steps }: ExecutionSequenceSectionProps) {
  return (
    <section className="pt-0">
      <div className="container">
        <div className="row mb-4">
          <div className="col-lg-12">
            <div className="subtitle">Execution Sequence</div>
            <h2>How We Deliver Your Space</h2>
          </div>
        </div>
        <div className="row justify-content-center">
          {steps.map((step, idx) => (
            <div
              key={step.stepNumber || idx}
              data-wow-delay={`${0.2 * (idx + 1)}s`}
              className={`col-6 col-md-3 de-step wow fadeInRight ${
                idx < steps.length - 1 ? "de-step-arrow" : ""
              }`}
            >
              <div className="de-step-icon">
                <i className={getFaClass(step.iconName)} />
              </div>
              <h2 className="hs-4">{step.title}</h2>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
