import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Verilog for Digital Design course completion certificate for Vishal J",
  description:
    "The certificate verifies that Vishal J has successfully completed the free course Verilog for Digital",
};

const SKILLS_COVERED = [
  "VERILOG HDL",
  "RTL DESIGN",
  "COMBINATIONAL LOGIC",
  "FPGA IMPLEMENTATION",
  "DIGITAL LOGIC DESIGN",
  "TESTBENCH DEVELOPMENT",
  "HARDWARE VERIFICATION",
  "SIMULATION & DEBUGGING",
  "SEQUENTIAL CIRCUIT DESIGN",
  "FINITE STATE MACHINE DESIGN",
  "SYNTHESIS & TIMING ANALYSIS",
] as const;

const CONFETTI_PATTERN = `url("data:image/svg+xml,%3Csvg width='260' height='260' viewBox='0 0 260 260' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill-opacity='0.35'%3E%3Crect x='22' y='18' width='12' height='4' rx='2' transform='rotate(28 28 20)' fill='%23FDE047'/%3E%3Crect x='95' y='14' width='10' height='3.5' rx='1.75' transform='rotate(-40 100 16)' fill='%2393C5FD'/%3E%3Crect x='172' y='26' width='13' height='4' rx='2' transform='rotate(15 178 28)' fill='%23F9A8D4'/%3E%3Crect x='232' y='44' width='11' height='3.5' rx='1.75' transform='rotate(-22 237 46)' fill='%2386EFAC'/%3E%3Crect x='54' y='72' width='11' height='4' rx='2' transform='rotate(-55 60 74)' fill='%23C4B5FD'/%3E%3Crect x='136' y='64' width='13' height='4' rx='2' transform='rotate(42 142 66)' fill='%23FDBA74'/%3E%3Crect x='204' y='88' width='10' height='3.5' rx='1.75' transform='rotate(68 209 90)' fill='%237DD3FC'/%3E%3Crect x='16' y='128' width='13' height='4' rx='2' transform='rotate(-18 22 130)' fill='%2386EFAC'/%3E%3Crect x='88' y='118' width='10' height='3.5' rx='1.75' transform='rotate(35 93 120)' fill='%23F9A8D4'/%3E%3Crect x='158' y='138' width='12' height='4' rx='2' transform='rotate(-48 164 140)' fill='%23FDE047'/%3E%3Crect x='226' y='146' width='12' height='4' rx='2' transform='rotate(24 232 148)' fill='%23C4B5FD'/%3E%3Crect x='42' y='186' width='12' height='4' rx='2' transform='rotate(52 48 188)' fill='%2393C5FD'/%3E%3Crect x='118' y='194' width='11' height='3.5' rx='1.75' transform='rotate(-30 123 196)' fill='%23FDBA74'/%3E%3Crect x='184' y='204' width='13' height='4' rx='2' transform='rotate(12 190 206)' fill='%2386EFAC'/%3E%3Crect x='240' y='224' width='10' height='3.5' rx='1.75' transform='rotate(-62 245 226)' fill='%23F9A8D4'/%3E%3Crect x='74' y='238' width='12' height='4' rx='2' transform='rotate(-14 80 240)' fill='%23FDE047'/%3E%3Crect x='146' y='244' width='10' height='3.5' rx='1.75' transform='rotate(46 151 246)' fill='%237DD3FC'/%3E%3C/g%3E%3C/svg%3E")`;

export default function CertificatePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1f2937]">
      {/* Top Header */}
      <header className="sticky top-0 z-20 flex h-[56px] lg:h-[52px] w-full items-center bg-white px-3.5 sm:px-6 border-b border-[#e5e7eb] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center shrink-0"
          aria-label="Great Learning Home"
        >
          <Image
            src="/logo-brand.svg"
            alt="Great Learning"
            width={110}
            height={34}
            priority
            className="h-[34px] lg:h-[32px] w-auto"
          />
        </a>
        <h1 className="hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 text-[15px] font-normal text-[#334155]">
          Course Certificate
        </h1>
      </header>

      {/* Main Content with Subtle Confetti Background */}
      <main
        className="flex-1 bg-[#fcfcfd] px-3.5 sm:px-6 pt-5 lg:pt-6 pb-8 lg:pb-8"
        style={{ backgroundImage: CONFETTI_PATTERN }}
      >
        <div className="mx-auto flex w-full max-w-[1140px] flex-col lg:flex-row items-start justify-between gap-5 lg:gap-6">
          {/* Left Column: Certificate + Verification Note */}
          <section className="w-full lg:flex-1 lg:min-w-0">
            <div className="bg-white shadow-[0_2px_16px_rgba(15,23,42,0.08)]">
              <Image
                src="/v-certificate.jpeg"
                alt="Certificate of Completion awarded to Vishal J for Verilog for Digital Design"
                width={2528}
                height={1782}
                priority
                className="block w-full h-auto"
              />
            </div>

            <p className="mt-3 lg:mt-3.5 text-[13.5px] lg:text-[14px] leading-[1.7] lg:leading-[1.5] text-[#334155]">
              The certificate above verifies that Vishal J has
              successfully completed the course{" "}
              <a
                href="#"
                className="text-[#1d6ee3] hover:underline"
              >
                Verilog for Digital Design
              </a>
            </p>
          </section>

          {/* Right Column: Course Info & Skills */}
          <aside
            id="course-details"
            className="w-full lg:w-[278px] shrink-0"
          >
            <p className="text-[16.5px] lg:text-[15px] leading-[1.4] text-[#475569]">
              Course completed by{" "}
              <span className="lg:block lg:text-[16px] lg:font-medium lg:leading-[1.4] lg:text-[#1e293b]">
                Vishal J
              </span>
            </p>

            {/* Course Cover */}
            <div className="mt-2.5 w-full overflow-hidden rounded-[6px] bg-[#0f172a] shadow-xs">
              <Image
                src="/course-cover.jpg"
                alt="Verilog for Digital Design course cover"
                width={612}
                height={344}
                priority
                className="block h-[145px] sm:h-[180px] lg:h-auto w-full object-cover"
              />
            </div>

            {/* Course Title */}
            <h2 className="mt-3.5 text-[21px] lg:text-[22px] font-normal leading-[1.25] text-[#1e293b]">
              Verilog for Digital Design
            </h2>

            {/* Rating & Course Metadata */}
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[13px] lg:text-[12px] text-[#64748b]">
              <span className="inline-flex items-center gap-1">
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4 lg:h-3.5 lg:w-3.5 text-[#eab308]"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.174 3.612a1 1 0 00.95.69h3.798c.969 0 1.371 1.24.588 1.81l-3.073 2.232a1 1 0 00-.364 1.118l1.174 3.612c.3.921-.755 1.688-1.54 1.118l-3.073-2.232a1 1 0 00-1.176 0l-3.073 2.232c-.784.57-1.838-.197-1.539-1.118l1.174-3.612a1 1 0 00-.364-1.118L2.54 9.04c-.783-.57-.38-1.81.588-1.81h3.798a1 1 0 00.95-.69l1.173-3.612z" />
                </svg>
                <span>4.44 (62)</span>
              </span>
              <span aria-hidden="true">•</span>
              <span>2.0 Hours</span>
              <span aria-hidden="true">•</span>
              <span>182 Enrolled</span>
            </div>

            {/* Skills Covered */}
            <div className="mt-4">
              <h3 className="text-[14px] font-normal lg:font-medium text-[#334155]">
                Skills Covered
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2 lg:gap-1.5">
                {SKILLS_COVERED.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-[4px] lg:rounded-[3px] bg-[#edf3fb] px-2.5 py-1.5 lg:px-2.5 lg:py-[5px] text-[11px] lg:text-[10.5px] font-normal lg:font-medium uppercase leading-[1.2] tracking-[0.02em] text-[#334155]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Enrol CTA */}
            <div className="mt-5 lg:mt-4">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-[4px] bg-[#1967d2] px-5 py-2.5 text-[12px] lg:text-[11.5px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#1557b0]"
              >
                ENROL FOR FREE
              </a>
            </div>

            {/* Share Course Link */}
            <div className="mt-4 lg:mt-3">
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-2 lg:gap-1.5 text-[12px] lg:text-[11px] font-medium uppercase tracking-[0.03em] text-[#1d6ee3] lg:text-[#475569] transition-colors hover:text-[#1557b0] lg:hover:text-[#1e293b]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 lg:h-3.5 lg:w-3.5 text-[#1e293b]"
                >
                  <circle cx="18" cy="5" r="3" fill="currentColor" />
                  <circle cx="6" cy="12" r="3" fill="currentColor" />
                  <circle cx="18" cy="19" r="3" fill="currentColor" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                <span>SHARE COURSE WITH FRIENDS</span>
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Bottom Promotional Banner */}
      <footer className="hidden sm:block w-full bg-[#0066ff] px-4 sm:px-6 py-3">
        <div className="mx-auto flex max-w-[1140px] flex-col sm:flex-row items-center justify-between gap-3 sm:gap-8">
          <p className="text-center sm:text-left text-[15px] lg:text-[18px] font-normal text-white">
            Learn in demand skills and get a certificate of your own on GL
            Academy
          </p>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-[4px] bg-white px-14 py-3 text-[12px] font-semibold uppercase tracking-[0.04em] text-[#1967d2] shadow-xs transition-colors hover:bg-[#f8fafc]"
          >
            JOIN FOR FREE
          </a>
        </div>
      </footer>
    </div>
  );
}
