import { Container } from "@/components/common/container";
import { Timeline } from "@/components/sections/Timeline";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-background py-24 md:py-32">
      <Container>
        <div className="max-w-3xl">
          <h2 id="process-title" className="text-heading text-balance text-white md:text-display-lg">
            Simple process.
            <br />
            Exceptional results.
          </h2>
        </div>
        <Timeline />
      </Container>
    </section>
  );
}
