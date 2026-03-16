<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const mouseX = ref(0);
const mouseY = ref(0);

function onMove(e: MouseEvent) {
  mouseX.value = e.clientX;
  mouseY.value = e.clientY;
}

onMounted(() => {
  mouseX.value = window.innerWidth;
  mouseY.value = window.innerHeight / 2;
  window.addEventListener("mousemove", onMove);
});

onBeforeUnmount(() => {
  window.removeEventListener("mousemove", onMove);
});

const timeline = [
  {
    value: "kickoff",
    date: t("timeline.kickoff.date"),
    dateTime: "01",
    title: "Ecosystem & Networking",
    description:
      "Our coworking hubs and regular events with corporate partners and fellow startups foster new collaborations and strategic alliances.",
  },
  {
    value: "network",
    date: t("timeline.network.date"),
    dateTime: "02",
    title: "Capital Access & Investor Readiness",
    description:
      "Gain direct links to angel investors and VCs, plus tailored investor-readiness programs that pave the way for lucrative syndicated deals.",
  },
  {
    value: "deals",
    date: t("timeline.deals.date"),
    dateTime: "03",
    title: "Expert Mentorship & Media Positioning",
    description:
      "One-on-one sessions with industry leaders, hands-on tech and business advisory, and dedicated PR support to fast-track your media visibility and market positioning.",
  },
];

type Mode = "startup" | "investor";
const mode = ref<Mode>("startup");

const tabBase =
  "w-1/2 py-2.5 text-sm sm:text-base font-medium rounded-xl transition ring-1 ring-white/10";
const tabActive = "bg-white text-black shadow";
const tabInactive = "bg-white/5 text-white hover:bg-white/10";
</script>
<template>
  <main class="overflow-hidden">
    <div
      class="cursor-gradient translate-x-[90%]"
      :style="{
        '--mouseX': mouseX + 'px',
        '--mouseY': mouseY + 'px',
      }"
    ></div>

    <div
      class="min-h-screen pt-32 pb-16 flex flex-col bg-[#0e1a0c] text-white font-sans selection:bg-sky-600/50"
    >
        <section
          id="accelerator"
          class="py-24 w-full relative z-[100] sm:py-32 flex justify-center"
        >
          <div class="mx-auto m-auto container">
            <h2
              v-gsap.whenVisible.from="{ y: 20, opacity: 0 }"
              class="text-[45px] max-w-[1100px] leading-[110%] sm:leading-[110%] text-white sm:text-[95px] font-medium"
            >
              From Startup to Scale-Up with AiXL8 Accelerator
            </h2>
            <p
              v-gsap.whenVisible.from="{ y: 20, opacity: 0 }"
              class="MonaspaceNeo font-[300] mt-6 text-left text-gray-200 max-w-[700px] text-base sm:text-lg"
            >
              The AiXL8 Accelerator is your all-in-one launchpad for turning an
              idea into a profitable, scalable business. We combine world-class
              infrastructure, expert guidance, and direct capital access.
            </p>

            <div
              class="mx-auto mt-16 grid grid-cols-1 gap-8 lg:mx-0 lg:grid-cols-3"
            >
              <div
                v-gsap.whenVisible.from="{ y: 20, opacity: 0 }"
                v-for="item in timeline"
                :key="item.value"
                class="group/tier border border-white/10 rounded-3xl p-8 ring-1 ring-white/10 xl:p-10"
              >
                <!-- Дата -->
                <span
                  class="flex items-center text-2xl font-semibold text-[#028140]"
                >
                  {{ item.dateTime }}
                </span>

                <!-- Заголовок -->
                <h3
                  class="mt-4 text-2xl font-semibold tracking-tight text-white"
                >
                  {{ item.title }}
                </h3>

                <!-- Описание -->
                <p
                  class="mt-2 text-sm sm:text-lg text-gray-200 MonaspaceNeo font-[300]"
                >
                  {{ item.description }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div id="membership" class="mb-16 w-full">
          <div
            class="mx-auto container relative bg-[#0e1a0c] z-[100] border border-white/10 max-w-[90%] px-6 lg:px-8 py-16 sm:py-32 rounded-2xl"
          >
            <!-- ─────────── Заголовок ─────────── -->
            <div class="mx-auto max-w-2xl text-center">
              <h2
                class="text-[45px] leading-[110%] sm:leading-[110%] text-white max-w-5xl inline-block text-5xl sm:text-[75px] font-medium"
              >
                Join the AiXL8 Accelerator
              </h2>
              <p class="mt-6 text-gray-200 text-base lg:text-lg font-[300]">
                Select your path. We accept both founders and investors.
              </p>
            </div>

            <!-- ─────────── Переключатель сегментов ─────────── -->
            <div
              class="mx-auto mt-8 lg:mt-12 max-w-2xl rounded-2xl p-1 bg-white/5 ring-1 ring-white/10 flex"
              role="tablist"
              aria-label="Apply as"
            >
              <button
                type="button"
                :class="[
                  tabBase,
                  mode === 'startup' ? tabActive : tabInactive,
                  'mr-1',
                ]"
                @click="mode = 'startup'"
                role="tab"
                :aria-selected="mode === 'startup'"
              >
                For Startups
              </button>
              <button
                type="button"
                :class="[
                  tabBase,
                  mode === 'investor' ? tabActive : tabInactive,
                  'ml-1',
                ]"
                @click="mode = 'investor'"
                role="tab"
                :aria-selected="mode === 'investor'"
              >
                For Investors
              </button>
            </div>

            <!-- ─────────── Форма: STARTUPS ─────────── -->
            <form
              v-if="mode === 'startup'"
              action="https://formsubmit.co/timur.kudratov@gmail.com"
              method="POST"
              class="mx-auto mt-8 lg:mt-10 max-w-2xl"
            >
              <input type="hidden" name="segment" value="startup" />
              <input
                type="hidden"
                name="_subject"
                value="AiXL8: Startup Application"
              />
              <input type="hidden" name="_template" value="table" />
              <!-- <input type="hidden" name="_next" value="https://aixl8.ai/thanks" /> -->
              <!-- <input type="text" name="_honey" style="display:none" /> -->

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  required
                  type="text"
                  name="first-name"
                  autocomplete="given-name"
                  :placeholder="`First name`"
                  class="w-full rounded-md border bg-transparent px-4 border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />
                <input
                  required
                  type="text"
                  name="last-name"
                  autocomplete="family-name"
                  :placeholder="`Last name`"
                  class="w-full rounded-md border px-4 bg-transparent border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />

                <input
                  required
                  type="email"
                  name="email"
                  autocomplete="email"
                  :placeholder="`Email`"
                  class="sm:col-span-2 w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />

                <input
                  required
                  type="text"
                  name="company"
                  autocomplete="organization"
                  placeholder="Company / Startup"
                  class="w-full rounded-md border bg-transparent px-4 border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />

                <input
                  required
                  type="text"
                  name="role"
                  autocomplete="organization-title"
                  placeholder="Role / Title"
                  class="w-full rounded-md border bg-transparent px-4 border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />

                <input
                  type="text"
                  name="website"
                  placeholder="Website or LinkedIn (optional)"
                  class="sm:col-span-2 w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />

                <select
                  name="stage"
                  class="w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none"
                >
                  <option class="bg-[#0e1a0c]" value="" selected>Stage</option>
                  <option class="bg-[#0e1a0c]" value="idea">Idea</option>
                  <option class="bg-[#0e1a0c]" value="mvp">
                    Prototype / MVP
                  </option>
                  <option class="bg-[#0e1a0c]" value="pre-seed">
                    Pre-seed
                  </option>
                  <option class="bg-[#0e1a0c]" value="seed">Seed</option>
                  <option class="bg-[#0e1a0c]" value="series-a">
                    Series A+
                  </option>
                  <option class="bg-[#0e1a0c]" value="corporate">
                    Corporate
                  </option>
                </select>

                <select
                  name="ai-focus"
                  class="w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none"
                >
                  <option class="bg-[#0e1a0c]" value="" selected>
                    AI Focus
                  </option>
                  <option class="bg-[#0e1a0c]" value="genai">
                    Generative AI
                  </option>
                  <option class="bg-[#0e1a0c]" value="cv">
                    Computer Vision
                  </option>
                  <option class="bg-[#0e1a0c]" value="nlp">NLP</option>
                  <option class="bg-[#0e1a0c]" value="agents">
                    Agentic / Automation
                  </option>
                  <option class="bg-[#0e1a0c]" value="predictive">
                    Predictive Analytics
                  </option>
                  <option class="bg-[#0e1a0c]" value="healthcare">
                    Healthcare AI
                  </option>
                  <option class="bg-[#0e1a0c]" value="fintech">
                    Fintech AI
                  </option>
                  <option class="bg-[#0e1a0c]" value="other">Other</option>
                </select>

                <select
                  name="team-size"
                  class="sm:col-span-2 w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none"
                >
                  <option class="bg-[#0e1a0c]" value="" selected>
                    Team Size
                  </option>
                  <option class="bg-[#0e1a0c]" value="1">1 (Solo)</option>
                  <option class="bg-[#0e1a0c]" value="2-5">2–5</option>
                  <option class="bg-[#0e1a0c]" value="6-10">6–10</option>
                  <option class="bg-[#0e1a0c]" value="11-50">11–50</option>
                  <option class="bg-[#0e1a0c]" value="51+">51+</option>
                </select>

                <textarea
                  required
                  name="message"
                  rows="4"
                  placeholder="What do you want to achieve with AiXL8? (accelerator, coworking, partnerships, funding)"
                  class="sm:col-span-2 w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                ></textarea>

                <div class="sm:col-span-2 flex items-start gap-3">
                  <input
                    id="agree-startup"
                    type="checkbox"
                    required
                    class="mt-1"
                  />
                  <label for="agree-startup" class="text-sm text-gray-300">
                    I agree to the privacy policy and understand this is not an
                    offer to sell securities.
                  </label>
                </div>
              </div>

              <button
                type="submit"
                class="mt-10 w-full flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm disabled:opacity-50"
              >
                Submit Startup Application
              </button>
            </form>

            <!-- ─────────── Форма: INVESTORS ─────────── -->
            <form
              v-else
              action="https://formsubmit.co/timur.kudratov@gmail.com"
              method="POST"
              class="mx-auto mt-8 lg:mt-10 max-w-2xl"
            >
              <input type="hidden" name="segment" value="investor" />
              <input
                type="hidden"
                name="_subject"
                value="AiXL8: Investor Interest"
              />
              <input type="hidden" name="_template" value="table" />
              <!-- <input type="hidden" name="_next" value="https://aixl8.ai/thanks" /> -->
              <!-- <input type="text" name="_honey" style="display:none" /> -->

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  required
                  type="text"
                  name="first-name"
                  autocomplete="given-name"
                  placeholder="First name"
                  class="w-full rounded-md border bg-transparent px-4 border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />
                <input
                  required
                  type="text"
                  name="last-name"
                  autocomplete="family-name"
                  placeholder="Last name"
                  class="w-full rounded-md border px-4 bg-transparent border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />

                <input
                  required
                  type="email"
                  name="email"
                  autocomplete="email"
                  placeholder="Work email"
                  class="sm:col-span-2 w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />

                <input
                  type="text"
                  name="org"
                  placeholder="Fund / Family Office / Company"
                  class="w-full rounded-md border bg-transparent px-4 border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />
                <input
                  type="text"
                  name="website"
                  placeholder="Website or LinkedIn"
                  class="w-full rounded-md border bg-transparent px-4 border-white/10 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                />

                <select
                  name="investor-type"
                  class="w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none"
                >
                  <option class="bg-[#0e1a0c]" value="" selected>
                    Investor type
                  </option>
                  <option class="bg-[#0e1a0c]" value="angel">Angel</option>
                  <option class="bg-[#0e1a0c]" value="vc">VC</option>
                  <option class="bg-[#0e1a0c]" value="fo">Family Office</option>
                  <option class="bg-[#0e1a0c]" value="cvc">Corporate VC</option>
                  <option class="bg-[#0e1a0c]" value="fof">
                    Fund of Funds
                  </option>
                </select>

                <select
                  name="check-size"
                  class="w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none"
                >
                  <option class="bg-[#0e1a0c]" value="" selected>
                    Typical ticket
                  </option>
                  <option class="bg-[#0e1a0c]" value="10-25k">$10–25k</option>
                  <option class="bg-[#0e1a0c]" value="25-50k">$25–50k</option>
                  <option class="bg-[#0e1a0c]" value="50-100k">$50–100k</option>
                  <option class="bg-[#0e1a0c]" value="100-250k">
                    $100–250k
                  </option>
                  <option class="bg-[#0e1a0c]" value="250-500k">
                    $250–500k
                  </option>
                  <option class="bg-[#0e1a0c]" value="500k+">$500k+</option>
                </select>

                <select
                  name="stage-pref"
                  class="w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none"
                >
                  <option class="bg-[#0e1a0c]" value="" selected>
                    Stage preference
                  </option>
                  <option class="bg-[#0e1a0c]" value="pre-seed">
                    Pre-seed
                  </option>
                  <option class="bg-[#0e1a0c]" value="seed">Seed</option>
                  <option class="bg-[#0e1a0c]" value="series-a">
                    Series A
                  </option>
                </select>

                <select
                  name="lead-follow"
                  class="w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none"
                >
                  <option class="bg-[#0e1a0c]" value="" selected>
                    Lead / Follow
                  </option>
                  <option class="bg-[#0e1a0c]" value="lead">Can lead</option>
                  <option class="bg-[#0e1a0c]" value="follow">
                    Prefer follow
                  </option>
                  <option class="bg-[#0e1a0c]" value="both">Both</option>
                </select>

                <select
                  name="focus"
                  class="sm:col-span-2 w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none"
                >
                  <option class="bg-[#0e1a0c]" value="" selected>
                    Focus areas
                  </option>
                  <option class="bg-[#0e1a0c]" value="genai">
                    Generative AI
                  </option>
                  <option class="bg-[#0e1a0c]" value="cv">
                    Computer Vision
                  </option>
                  <option class="bg-[#0e1a0c]" value="nlp">NLP</option>
                  <option class="bg-[#0e1a0c]" value="agents">
                    Agentic / Automation
                  </option>
                  <option class="bg-[#0e1a0c]" value="healthcare">
                    Healthcare
                  </option>
                  <option class="bg-[#0e1a0c]" value="fintech">Fintech</option>
                  <option class="bg-[#0e1a0c]" value="other">Other</option>
                </select>

                <textarea
                  name="message"
                  rows="4"
                  placeholder="Notes (deal flow, target geos, timeline, syndicate info)"
                  class="sm:col-span-2 w-full rounded-md bg-transparent border-white/10 border px-4 py-3 text-white placeholder-gray-400 ring-1 ring-white/10 focus:outline-none"
                ></textarea>

          

                <div class="sm:col-span-2 flex items-start gap-3">
                  <input
                    id="agree-investor"
                    type="checkbox"
                    required
                    class="mt-1"
                  />
                  <label for="agree-investor" class="text-sm text-gray-300">
                    I agree to the privacy policy and understand this is an
                    expression of interest, not a public offering.
                  </label>
                </div>
              </div>

              <button
                type="submit"
                class="mt-10 w-full flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm disabled:opacity-50"
              >
                Join as Investor
              </button>
            </form>
          </div>
        </div>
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
</style>
