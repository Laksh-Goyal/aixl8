<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from "vue";
import { useI18n } from "vue-i18n";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ─────────────────────────────────────────────────────────────
// Page meta
// ─────────────────────────────────────────────────────────────
definePageMeta({
  title: "AI Expert Academy",
});

// i18n (пока используем статичный текст; ключи можно добавить позже)
const { locale } = useI18n();

// ─────────────────────────────────────────────────────────────
// Mouse-follow gradient
// ─────────────────────────────────────────────────────────────
const mouseX = ref(0);
const mouseY = ref(0);
function onMove(e: MouseEvent) {
  mouseX.value = e.clientX;
  mouseY.value = e.clientY;
}

onMounted(() => {
  mouseX.value = window.innerWidth; // старт справа
  mouseY.value = window.innerHeight / 2;
  window.addEventListener("mousemove", onMove);
});

onBeforeUnmount(() => {
  window.removeEventListener("mousemove", onMove);
});

// ─────────────────────────────────────────────────────────────
// GSAP counters
// ─────────────────────────────────────────────────────────────
gsap.registerPlugin(ScrollTrigger);

function animateCount(
  el: HTMLElement,
  target: number,
  prefix: string,
  suffix: string,
  duration = 1500
) {
  let start: number | null = null;
  function step(ts: number) {
    if (start === null) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const value = Math.floor(progress * target);
    el.innerText = `${prefix}${value}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
    else el.innerText = `${prefix}${target}${suffix}`;
  }
  requestAnimationFrame(step);
}

onMounted(() => {
  nextTick(() => {
    document.querySelectorAll<HTMLElement>(".js-count").forEach((el) => {
      const target = parseFloat(el.dataset.target || "0");
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      ScrollTrigger.create({
        trigger: el,
        start: "top 80%",
        onEnter: () => animateCount(el, target, prefix, suffix),
        once: true,
      });
    });
  });
});

// ─────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────
const features = [
  {
    title: "Employer-ready curriculum",
    text: "Purpose-built for UAE industries: finance, healthcare, logistics, hospitality, and public sector.",
    cta: "See syllabus",
    href: "#tracks",
  },
  {
    title: "Portfolio project",
    text: "Ship a real use case (agent, workflow or dashboard) you can demo to employers or clients.",
    cta: "View examples",
    href: "#tracks",
  },
  {
    title: "Corporate & executive cohorts",
    text: "Private cohorts for teams and concise sprints for leadership to align strategy and guardrails.",
    cta: "Upskill your team",
    href: "#consultation",
  },
  {
    title: "Arabic & English delivery",
    text: "Bilingual instruction and materials. Local case studies. Cultural and regulatory context.",
    cta: "Language options",
    href: "#consultation",
  },
  {
    title: "Modern tooling stack",
    text: "Hands-on with OpenAI, Claude, Vertex AI, LangChain, RAG, agent frameworks and prompt ops.",
    cta: "Tooling we teach",
    href: "#tracks",
  },
  {
    title: "Ethics & compliance",
    text: "Responsible AI, data privacy, evaluation, and change management from day one.",
    cta: "How we stay safe",
    href: "#tracks",
  },
];

const tracks = [
  {
    title: "AI for Business Leaders (Non-technical)",
    items: [
      "AI strategy & use-case discovery for UAE sectors",
      "Change management & ROI",
      "Risk, privacy, and procurement",
      "Outcome: a 90-day adoption roadmap",
    ],
  },
  {
    title: "AI for Operations & Customer Service",
    items: [
      "Process mapping & automation candidates",
      "Copilots and agents for support teams",
      "Quality, safety, and handoff design",
      "Outcome: live workflow automations (20–30% time saved)",
    ],
  },
  {
    title: "AI for Marketing & Growth",
    items: [
      "Content engines, segmentation & personalization",
      "Search & ads with AI, analytics uplift",
      "UAE-specific campaigns & localization",
      "Outcome: measurable lift in CAC/LTV metrics",
    ],
  },
  {
    title: "Data & Analytics for Decision-Makers",
    items: [
      "From spreadsheets to AI-assisted dashboards",
      "RAG over internal docs, evaluation basics",
      "Governance & data contracts",
      "Outcome: self-serve analytics and insight cadence",
    ],
  },
  {
    title: "Developers: LLM Apps & Agents",
    items: [
      "Prompting, tools & function calling",
      "RAG, vector DBs, evals & guardrails",
      "Deploy, monitor, and iterate",
      "Outcome: production-ready agent or micro-app",
    ],
  },
  {
    title: "Public Sector & Regulated Industries",
    items: [
      "Use cases for government, healthcare, finance",
      "Responsible AI & auditability",
      "Vendor landscape and build-vs-buy",
      "Outcome: compliant pilot scoped with KPIs",
    ],
  },
];

// ─────────────────────────────────────────────────────────────
// Form state (простая отправка через formsubmit)
// ─────────────────────────────────────────────────────────────
const loading = ref(false);
function handleSubmit() {
  loading.value = true; // нативная отправка формы продолжится
}
</script>

<template>
  <main class="overflow-hidden">
    <!-- Follow‑cursor glow -->
    <div
      class="cursor-gradient translate-x-[90%]"
      :style="{ '--mouseX': mouseX + 'px', '--mouseY': mouseY + 'px' }"
    />

    <div
      class="min-h-[100vh] flex flex-col bg-[#0e1a0c] text-white font-sans selection:bg-sky-600/50"
    >
      <!-- HERO -->
      <header
        class="relative flex items-center sm:py-0 py-[40px] h-[auto] sm:h-[90vh] md:h-[100vh] overflow-hidden"
      >
        <video
          class="absolute inset-0 w-full h-full object-cover pointer-events-none"
          autoplay
          muted
          loop
          playsinline
          src="/img/home/01.mp4"
        />
        <div class="absolute inset-0 bg-[#10441766]" />

        <div class="relative z-[100] container mx-auto py-28 sm:py-36">
          <div class="max-w-[800px]">
            <p class="uppercase tracking-wider text-white/80 text-sm">
              AI Academy — UAE
            </p>
            <h1
              class="mt-3 text-[48px] sm:text-[86px] leading-[110%] font-medium"
            >
              AI skills for the UAE economy
            </h1>
            <p
              class="MonaspaceNeo font-[300] text-base sm:text-lg text-gray-200 mt-5 max-w-[640px] leading-[160%]"
            >
              Practical, employer-ready training for professionals and teams in
              Dubai and Abu Dhabi. Choose a track, build a portfolio project,
              and start deploying AI at work within 4–6 weeks. Book a
              <strong>free 30-minute consultation</strong> to find your best
              path.
            </p>
            <div class="mt-10 flex gap-4 flex-wrap">
              <Button
                as="a"
                href="#consultation"
                class="bg-white w-[255px] text-black px-8 font-medium MonaspaceNeo"
              >
                Book Free Consultation
              </Button>
              <Button
                as="a"
                href="#tracks"
                variant="outline"
                class="border-white/30 w-[255px] bg-white/5 px-8 MonaspaceNeo"
              >
                Explore Tracks
              </Button>
            </div>
          </div>
        </div>
      </header>

      <!-- STATS + TRUST: The AI Revolution is Here -->
      <section class="py-16 sm:py-24 relative z-[100]">
        <div class="container mx-auto">
          <!-- TRUST STRIP (bigger logos + glass card) -->

          <!-- HEADLINE -->
          <div class="max-w-5xl">
            <h2 class="text-[40px] sm:text-[64px] leading-[110%] font-medium">
              The AI Shift in the UAE
            </h2>
            <p
              class="MonaspaceNeo font-[300] text-base sm:text-lg text-gray-200 mt-4 max-w-[760px]"
            >
              The job market is transforming fast. Upskill now to stay
              competitive.
            </p>
          </div>

          <!-- STATS GRID -->
          <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <!-- Card 1 -->
            <div
              class="rounded-2xl border border-white/10 p-6 bg-white/[0.06] backdrop-blur-sm hover:bg-white/[0.09] transition"
            >
              <div class="text-5xl font-semibold leading-none">
                <span class="js-count" data-target="30" data-suffix="%"
                  >30</span
                >
              </div>
              <div class="mt-3 text-gray-200 MonaspaceNeo font-[300]">
                of current working hours could be automated by 2030
              </div>
            </div>

            <!-- Card 2 -->
            <div
              class="rounded-2xl border border-white/10 p-6 bg-white/[0.06] backdrop-blur-sm hover:bg-white/[0.09] transition"
            >
              <div class="text-5xl font-semibold leading-none">
                <span class="js-count" data-target="42" data-suffix="%"
                  >42</span
                >
              </div>
              <div class="mt-3 text-gray-200 MonaspaceNeo font-[300]">
                of enterprises already use AI in business today
              </div>
            </div>
          </div>

          <div class="mt-10 sm:mt-14 m-auto">
            <div
              class="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_6px_30px_rgba(16,68,23,0.25)] p-5 sm:p-6"
            >
              <div class="flex flex-col gap-4">
                <!-- line 1 -->
                <div
                  class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3"
                >
                  <span
                    class="text-[11px] sm:text-xs uppercase tracking-wider text-white/70 MonaspaceNeo"
                    >Certification by</span
                  >
                  <span class="text-sm sm:text-base font-medium text-white"
                    >Maverick Business London Academy</span
                  >
                </div>

                <div class="h-px bg-white/10"></div>

                <!-- line 2 -->
                <div
                  class="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
                >
                  <span
                    class="text-[11px] sm:text-xs uppercase tracking-wider text-white/70 MonaspaceNeo"
                    >Powered by</span
                  >
                  <div class="flex flex-wrap items-center gap-5 sm:gap-8">
                    <!-- Divider dot -->
                    <span
                      class="hidden sm:inline-block w-1 h-1 rounded-full bg-white/30"
                    ></span>
                    <!-- Maverick -->
                    <img
                      src="/img/maverick.jpg"
                      alt="Maverick Business London Academy"
                      class="h-28 sm:h-28  w-auto opacity-95 object-contain rounded-md drop-shadow"
                      loading="lazy"
                    />
                  </div>
                </div>

                <!-- tiny caption -->
                <p
                  class="MonaspaceNeo font-[300] "
                >
                  Diplomas and certificates are issued by
                  <span class="text-white/80 font-bold"
                    >Maverick Business London Academy</span
                  >.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Footer -->
      <section class="py-12 sm:py-20 relative z-[100]">
        <div class="container mx-auto">
          <div
            class="rounded-2xl border border-white/10 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gradient-to-r from-white/5 to-transparent"
          >
            <div>
              <p class="uppercase tracking-wider text-white/80 text-sm">
                AI Academy — UAE
              </p>
              <h4 class="mt-2 text-2xl sm:text-3xl font-semibold">
                Built in Dubai. Powered by global expertise.
              </h4>
            </div>
            <div class="flex gap-3">
              <Button
                as="a"
                href="#consultation"
                class="bg-white text-black px-8 MonaspaceNeo font-medium"
                >Book Consultation</Button
              >
            </div>
          </div>
        </div>
      </section>

      <!-- Automate 80% of Your Business -->
      <section class="py-12 sm:py-20 relative z-[100]">
        <div class="container mx-auto">
          <div class="grid lg:grid-cols-12 gap-10 items-center">
            <div class="lg:col-span-7">
              <h3
                class="text-[36px] sm:text-[56px] leading-[110%] font-medium max-w-3xl"
              >
                From pilot to ROI in 6–8 weeks
              </h3>
              <p
                class="MonaspaceNeo font-[300] text-base sm:text-lg text-gray-200 mt-4 max-w-[720px]"
              >
                We help your team identify high-value use cases, select the
                right tools, and deploy safely with data governance. Expect
                20–30% of routine tasks to be automated across functions like
                customer service, operations, marketing, and finance.
              </p>
              <div class="mt-8 flex gap-4 flex-wrap">
                <Button
                  as="a"
                  href="#consultation"
                  class="bg-white text-black px-8 MonaspaceNeo font-medium"
                >
                  Plan Your First Pilot
                </Button>
              </div>
            </div>
            <div class="lg:col-span-5">
              <img
                src="/img/01.jpg"
                alt="AI Automation"
                class="rounded-2xl w-full object-cover h-[320px] lg:h-[420px]"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="py-16 sm:py-24 relative z-[100]">
        <div class="container mx-auto">
          <h3 class="text-[36px] sm:text-[56px] leading-[110%] font-medium">
            What You Get
          </h3>
          <div class="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              v-for="f in features"
              :key="f.title"
              :href="f.href"
              class="group block rounded-3xl border border-white/10 p-8 ring-1 ring-white/10 hover:bg-white/5 transition"
            >
              <h4 class="text-2xl font-semibold">{{ f.title }}</h4>
              <p class="mt-3 text-gray-200 MonaspaceNeo font-[300]">
                {{ f.text }}
              </p>
              <div class="mt-6 inline-flex items-center gap-2">
                <span class="text-sm font-medium">{{ f.cta }}</span>
                <span aria-hidden>→</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- Tracks / Curriculum -->
      <section id="tracks" class="py-16 sm:py-24 relative z-[100]">
        <div class="container mx-auto">
          <div class="max-w-4xl">
            <h3 class="text-[36px] sm:text-[56px] leading-[110%] font-medium">
              Learning Tracks
            </h3>
            <p
              class="MonaspaceNeo font-[300] text-base sm:text-lg text-gray-200 mt-4"
            >
              Pick the path that fits your goals. Each track ends with a
              portfolio-grade project and a clear on-the-job application plan.
            </p>
          </div>

          <div
            class="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            <div
              v-for="t in tracks"
              :key="t.title"
              class="rounded-3xl border border-white/10 p-8 bg-gradient-to-b from-white/5 to-white/0"
            >
              <h4 class="text-xl font-semibold">{{ t.title }}</h4>
              <ul
                class="mt-3 space-y-2 text-gray-200 MonaspaceNeo font-[300] list-disc list-inside"
              >
                <li v-for="it in t.items" :key="it">{{ it }}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- Consultation Form -->
      <section id="consultation" class="my-16 smmy-24 relative z-[100]">
        <div class="container mx-auto">
          <div
            class="bg-[#0e1a0c] py-16 sm:py-24 z-[100] border border-white/10 rounded-2xl p-8 sm:p-12 mx-auto"
          >
            <div class="text-center">
              <h3 class="text-[32px] sm:text-[48px] leading-[110%] font-medium">
                Book a Free 30-minute Consultation
              </h3>
              <p
                class="MonaspaceNeo font-[300] text-base sm:text-lg text-gray-200 mt-3"
              >
                Tell us about your goals and context — we’ll recommend the right
                track, timeline, and first pilot.
              </p>
            </div>

            <form
              class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
              action="https://formsubmit.co/timur.kudratov@gmail.com"
              method="POST"
              @submit="handleSubmit"
            >
              <input
                type="hidden"
                name="_subject"
                value="Academy Consultation (30 min)"
              />
              <input type="hidden" name="source" :value="`academy:${locale}`" />

              <input
                required
                name="name"
                placeholder="Full name"
                class="input"
              />
              <input
                required
                type="email"
                name="email"
                placeholder="Email"
                class="input"
              />
              <input
                name="company"
                placeholder="Company (optional)"
                class="input"
              />
              <input name="role" placeholder="Role / Title" class="input" />

              <select name="level" class="input">
                <option class="bg-[#0e1a0c]" value="" selected>Level</option>
                <option class="bg-[#0e1a0c]" value="beginner">Beginner</option>
                <option class="bg-[#0e1a0c]" value="intermediate">
                  Intermediate
                </option>
                <option class="bg-[#0e1a0c]" value="advanced">Advanced</option>
              </select>

              <select name="goal" class="input">
                <option class="bg-[#0e1a0c]" value="" selected>Goal</option>
                <option class="bg-[#0e1a0c]" value="career">
                  Career growth
                </option>
                <option class="bg-[#0e1a0c]" value="business">
                  Business automation
                </option>
                <option class="bg-[#0e1a0c]" value="startup">
                  Build an AI product
                </option>
              </select>

              <textarea
                name="message"
                rows="4"
                placeholder="What do you want to achieve?"
                class="textarea sm:col-span-2"
              ></textarea>

              <div class="sm:col-span-2 mt-2 flex gap-3">
                <Button
                  type="submit"
                  class="bg-white text-black px-8 MonaspaceNeo font-medium"
                  :disabled="loading"
                >
                  <span v-if="!loading">Book Consultation</span>
                  <span v-else>Sending…</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.cursor-gradient {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 50;
  background:
    radial-gradient(
      circle 400px at var(--mouseX) var(--mouseY),
      rgba(30, 87, 30, 0.4) 0%,
      transparent 80%
    ),
    radial-gradient(
      circle 200px at var(--mouseX) var(--mouseY),
      rgba(14, 69, 14, 0.3) 0%,
      transparent 90%
    );
  filter: blur(15px);
  mix-blend-mode: screen;
  transform: translateZ(0);
  transition: background-position 0.1s ease-out;
}

.input {
  @apply w-full rounded-md border bg-transparent px-4 border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none;
}
.textarea {
  @apply w-full rounded-md border bg-transparent px-4 border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none;
}
</style>
