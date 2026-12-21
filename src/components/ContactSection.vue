<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import BrandIcon from './BrandIcon.vue'
import { useCosmos } from '../composables/useCosmos'
import { assetUrl } from '../utils/asset'
import { profile } from '../data/profile'

const { triggerShockwave, triggerWarp, setNebulaTint } = useCosmos()

const topics = [
  {
    id: 'fulltime',
    label: 'Full-Time Role',
    color: '#6366f1',
    placeholder: 'Share the role, team, and stack you are hiring for...',
  },
  {
    id: 'backend',
    label: 'Web & Backend',
    color: '#0ea5e9',
    placeholder: 'Tell me about the web system, API, or architecture challenge...',
  },
  {
    id: 'automation',
    label: 'Automation & Data',
    color: '#10b981',
    placeholder: 'Describe the workflow automation or dashboard metrics you need...',
  },
  {
    id: 'hello',
    label: 'Just Say Hi',
    color: '#a855f7',
    placeholder: 'Write a quick note, question, or coffee chat invite...',
  },
]

const selectedTopic = ref(topics[0].id)
const sendChannel = ref('email')
const hoveredNode = ref('')
const form = reactive({ name: '', email: '', message: '' })
const copied = ref(false)
const launched = ref(false)
const surabayaTime = ref('')

let copyTimer = null
let launchTimer = null
let clockTimer = null

const activeTopic = computed(
  () => topics.find((item) => item.id === selectedTopic.value) || topics[0],
)

const completedSteps = computed(() => [
  form.name.length >= 2,
  form.email.includes('@'),
  form.message.length >= 4,
])

const whatsappHref = computed(() => {
  const cleanDigits =
    profile.whatsappNumber ||
    profile.phone.replace(/[^\d]/g, '').replace(/^0/, '62')
  return `https://wa.me/${cleanDigits}`
})

const githubUrl = computed(
  () =>
    profile.socials.find((s) => s.icon === 'github')?.url ||
    'https://github.com/sugengharianto123',
)

const linkedinUrl = computed(
  () =>
    profile.socials.find((s) => s.icon === 'linkedin')?.url ||
    'https://www.linkedin.com/in/sugeng-harianto-96013524b/',
)

const channels = computed(() => [
  {
    id: 'email',
    title: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
    color: '#38bdf8',
    shiftClass: 'sat-card--arc-top',
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    value: profile.phone,
    href: whatsappHref.value,
    external: true,
    color: '#10b981',
    shiftClass: 'sat-card--arc-upper',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    value: profile.fullName || 'Sugeng Harianto',
    href: linkedinUrl.value,
    external: true,
    color: '#6366f1',
    shiftClass: 'sat-card--arc-lower',
  },
  {
    id: 'github',
    title: 'GitHub',
    value: '@sugengharianto123',
    href: githubUrl.value,
    external: true,
    color: '#a855f7',
    shiftClass: 'sat-card--arc-bottom',
  },
])

function updateSurabayaClock() {
  try {
    surabayaTime.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    surabayaTime.value = '--:--'
  }
}

function hoverChannel(node) {
  hoveredNode.value = node?.id || ''
  setNebulaTint(node?.color || '')
}

function pickTopic(topic, e) {
  selectedTopic.value = topic.id
  setNebulaTint(topic.color)
  if (e?.clientX) triggerShockwave(e.clientX, e.clientY, topic.color)
}

async function copyEmail(e) {
  try {
    await navigator.clipboard.writeText(profile.email)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = profile.email
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    try {
      document.execCommand('copy')
    } catch {
      /* ignored */
    }
    textarea.remove()
  }

  if (e?.clientX) triggerShockwave(e.clientX, e.clientY, '#38bdf8')
  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 2200)
}

function sendMessage(e) {
  triggerWarp(850)
  const rect = e?.currentTarget?.getBoundingClientRect?.()
  if (rect) {
    triggerShockwave(rect.left + rect.width / 2, rect.top + rect.height / 2, activeTopic.value.color)
  }

  const recipient = profile.fullName || profile.name
  const topicName = activeTopic.value.label

  if (sendChannel.value === 'whatsapp') {
    const text = encodeURIComponent(
      `Hi ${recipient}, saya ${form.name} (${form.email}).\n[${topicName}]\n\n${form.message}`,
    )
    const waUrl = `${whatsappHref.value}?text=${text}`
    const opened = window.open(waUrl, '_blank', 'noopener,noreferrer')
    if (!opened) {
      window.location.href = waUrl
    }
  } else {
    const subject = encodeURIComponent(`[${topicName}] ${form.name} — Portfolio Inquiry`)
    const body = encodeURIComponent(
      `Hi ${recipient},\n\nTopic: ${topicName}\n\n${form.message}\n\nBest,\n${form.name}\n${form.email}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  launched.value = true
  clearTimeout(launchTimer)
  launchTimer = setTimeout(() => {
    launched.value = false
  }, 4500)
}

onMounted(() => {
  updateSurabayaClock()
  clockTimer = setInterval(updateSurabayaClock, 30000)
})

onBeforeUnmount(() => {
  clearTimeout(copyTimer)
  clearTimeout(launchTimer)
  clearInterval(clockTimer)
})
</script>

<template>
  <section id="contact" class="section contact" @mouseleave="hoverChannel(null)">
    <div class="container">
      <SectionHeading
        eyebrow="Contact"
        title="Let’s get in touch."
        description="Based in Surabaya — reach out directly via email, WhatsApp, or LinkedIn for engineering roles and collaborations."
      />

      <div class="orbit-contact" v-reveal>
        <!-- Left: Interactive Planetary Constellation Map -->
        <div class="constellation" aria-label="Direct contact channels">
          <!-- Curved SVG Star Tethers -->
          <svg
            class="constellation__svg"
            viewBox="0 0 520 420"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="90" cy="196" r="78" class="const-ring const-ring--inner" />
            <circle cx="90" cy="196" r="136" class="const-ring const-ring--outer" />

            <path
              d="M 122 142 Q 186 76 244 58"
              class="tether"
              :class="{ 'tether--active': hoveredNode === 'email' }"
              style="--tether-color: #38bdf8"
            />
            <path
              d="M 146 178 Q 204 156 260 154"
              class="tether"
              :class="{ 'tether--active': hoveredNode === 'whatsapp' }"
              style="--tether-color: #10b981"
            />
            <path
              d="M 146 218 Q 204 252 260 258"
              class="tether"
              :class="{ 'tether--active': hoveredNode === 'linkedin' }"
              style="--tether-color: #6366f1"
            />
            <path
              d="M 122 254 Q 186 330 244 356"
              class="tether"
              :class="{ 'tether--active': hoveredNode === 'github' }"
              style="--tether-color: #a855f7"
            />
          </svg>

          <!-- Central Gravity Planet (Portrait + Local Surabaya Time + CV Location) -->
          <div class="gravity-col">
            <button
              type="button"
              class="gravity-hub"
              :aria-label="profile.fullName || profile.name"
              @click="triggerShockwave($event.clientX, $event.clientY, '#38bdf8')"
            >
              <span class="gravity-hub__halo" aria-hidden="true"></span>
              <span class="gravity-hub__orbit" aria-hidden="true">
                <span class="gravity-hub__moon"></span>
              </span>

              <div class="gravity-hub__core" :class="{ 'gravity-hub__core--photo': profile.avatar }">
                <template v-if="profile.avatar">
                  <img
                    :src="assetUrl('/sugeng-orbit.jpg')"
                    :alt="profile.fullName || profile.name"
                    class="gravity-hub__photo"
                    draggable="false"
                  />
                  <span class="gravity-hub__vignette" aria-hidden="true"></span>
                </template>
                <span v-else class="gravity-hub__monogram">SH</span>
              </div>

              <span v-if="surabayaTime" class="gravity-hub__clock">
                <Clock :size="11" aria-hidden="true" />
                <span>{{ surabayaTime }} WIB</span>
              </span>
            </button>

            <div class="location-pill">
              <MapPin :size="14" aria-hidden="true" />
              <div>
                <strong>{{ profile.fullName || profile.name }}</strong>
                <small>
                  {{ profile.address ? `${profile.address} · ${profile.location}` : profile.location }}
                </small>
              </div>
            </div>
          </div>

          <!-- Arc of Orbital Channel Satellites -->
          <ul class="satellite-arc">
            <li
              v-for="node in channels"
              :key="node.id"
              class="sat-node"
              :class="node.shiftClass"
              :style="{ '--sat-color': node.color }"
              @mouseenter="hoverChannel(node)"
              @mouseleave="hoverChannel(null)"
            >
              <a
                class="sat-card"
                :href="node.href"
                :target="node.external ? '_blank' : undefined"
                :rel="node.external ? 'noopener noreferrer' : undefined"
              >
                <span class="sat-orb" aria-hidden="true">
                  <Mail v-if="node.id === 'email'" :size="17" />
                  <MessageCircle v-else-if="node.id === 'whatsapp'" :size="17" />
                  <BrandIcon v-else :name="node.id" :size="17" />
                </span>

                <span class="sat-meta">
                  <small>{{ node.title }}</small>
                  <strong>{{ node.value }}</strong>
                </span>

                <ArrowUpRight v-if="node.external" :size="15" class="sat-arrow" aria-hidden="true" />
              </a>

              <!-- Quick Inline Actions (Copy Email / Direct Phone Dial) -->
              <button
                v-if="node.id === 'email'"
                type="button"
                class="sat-quick"
                :aria-label="copied ? 'Email copied' : 'Copy email address'"
                @click="copyEmail($event)"
              >
                <Check v-if="copied" :size="13" aria-hidden="true" />
                <Copy v-else :size="13" aria-hidden="true" />
                <span>{{ copied ? 'Copied' : 'Copy' }}</span>
              </button>

              <a
                v-else-if="node.id === 'whatsapp'"
                class="sat-quick"
                :href="`tel:${profile.phone.replace(/[^\d+]/g, '')}`"
                aria-label="Call phone number"
                title="Call directly"
              >
                <Phone :size="13" aria-hidden="true" />
                <span>Call</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Right: Astrolabe / Gyroscope Orbital Composer -->
        <div class="capsule-stage" :style="{ '--capsule-accent': activeTopic.color }">
          <div class="capsule-halo capsule-halo--outer" aria-hidden="true"></div>
          <div class="capsule-halo capsule-halo--inner" aria-hidden="true"></div>

          <form class="capsule-form" @submit.prevent="sendMessage($event)">
            <div class="capsule-head">
              <div>
                <h3 class="capsule-title">
                  <Sparkles :size="16" aria-hidden="true" />
                  <span>Write a Note</span>
                </h3>
                <p class="capsule-sub">Choose a topic &amp; send straight via email or WhatsApp.</p>
              </div>

              <!-- 3 Pure Visual Star Dots reflecting completed fields -->
              <div class="orbit-dots" aria-hidden="true">
                <span
                  v-for="(done, idx) in completedSteps"
                  :key="idx"
                  class="orbit-dot"
                  :class="{ 'orbit-dot--lit': done }"
                ></span>
              </div>
            </div>

            <!-- Interactive Topic Chips -->
            <div class="topic-row" role="group" aria-label="Conversation topic">
              <button
                v-for="topic in topics"
                :key="topic.id"
                type="button"
                class="topic-pill"
                :class="{ 'topic-pill--active': selectedTopic === topic.id }"
                :style="{ '--pill-color': topic.color }"
                @click="pickTopic(topic, $event)"
              >
                {{ topic.label }}
              </button>
            </div>

            <!-- Floating Underline Fields -->
            <div class="line-grid">
              <label class="line-field">
                <span>Your Name</span>
                <input
                  v-model.trim="form.name"
                  type="text"
                  name="name"
                  placeholder="e.g. Recruiter / Tech Lead"
                  autocomplete="name"
                  required
                />
                <i aria-hidden="true"></i>
              </label>

              <label class="line-field">
                <span>Your Email</span>
                <input
                  v-model.trim="form.email"
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  autocomplete="email"
                  required
                />
                <i aria-hidden="true"></i>
              </label>
            </div>

            <label class="line-field">
              <span>Message</span>
              <textarea
                v-model.trim="form.message"
                name="message"
                rows="3"
                :placeholder="activeTopic.placeholder"
                required
              ></textarea>
              <i aria-hidden="true"></i>
            </label>

            <!-- Dual Channel Switch + Launch CTA -->
            <div class="capsule-actions">
              <div class="channel-switch" role="group" aria-label="Send method">
                <button
                  type="button"
                  class="channel-btn"
                  :class="{ 'channel-btn--active': sendChannel === 'email' }"
                  @click="sendChannel = 'email'"
                >
                  <Mail :size="14" aria-hidden="true" />
                  <span>Email</span>
                </button>
                <button
                  type="button"
                  class="channel-btn"
                  :class="{ 'channel-btn--active': sendChannel === 'whatsapp' }"
                  @click="sendChannel = 'whatsapp'"
                >
                  <MessageCircle :size="14" aria-hidden="true" />
                  <span>WhatsApp</span>
                </button>
              </div>

              <button type="submit" class="btn btn--primary capsule-submit">
                <Send :size="16" aria-hidden="true" />
                <span>
                  {{
                    launched
                      ? 'Opening App…'
                      : sendChannel === 'whatsapp'
                        ? 'Send on WhatsApp'
                        : 'Send via Email'
                  }}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.orbit-contact {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  align-items: center;
  gap: clamp(2.2rem, 4.5vw, 3.8rem);
}

/* ---------- Left: Planetary Constellation Map ---------- */
.constellation {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: clamp(1.35rem, 2.6vw, 2.1rem);
  min-height: 400px;
}

.constellation__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: visible;
}

.const-ring {
  stroke: var(--border-strong);
  stroke-dasharray: 4 7;
  opacity: 0.45;
}

.tether {
  stroke: var(--border-strong);
  stroke-width: 1.4;
  stroke-dasharray: 5 6;
  opacity: 0.55;
  transition:
    stroke 0.28s ease,
    stroke-width 0.28s ease,
    opacity 0.28s ease;
}

.tether--active {
  stroke: var(--tether-color);
  stroke-width: 2.4;
  stroke-dasharray: none;
  opacity: 0.95;
  filter: drop-shadow(0 0 6px var(--tether-color));
}

.gravity-col {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
}

.gravity-hub {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 174px;
  height: 226px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.gravity-hub__halo {
  position: absolute;
  inset: -8px -10px;
  border-radius: 999px;
  background: radial-gradient(
    ellipse at center,
    color-mix(in srgb, var(--accent) 28%, transparent) 0%,
    transparent 68%
  );
  filter: blur(12px);
}

.gravity-hub__orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 186px;
  height: 186px;
  margin-top: -93px;
  margin-left: -93px;
  border-radius: 50%;
  border: 1.35px dashed color-mix(in srgb, var(--accent) 58%, var(--border));
  animation: hub-spin 18s linear infinite;
}

.gravity-hub__moon {
  position: absolute;
  top: -5px;
  left: 50%;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent-strong);
  transform: translateX(-50%);
  box-shadow: 0 0 12px var(--accent);
}

.gravity-hub__core {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 138px;
  height: 138px;
  padding: 0.65rem;
  overflow: hidden;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--accent) 52%, rgba(255, 255, 255, 0.45));
  background: radial-gradient(
    circle at 30% 22%,
    color-mix(in srgb, var(--accent) 18%, var(--surface)) 0%,
    color-mix(in srgb, var(--surface) 92%, transparent) 78%
  );
  backdrop-filter: blur(14px);
  box-shadow:
    var(--shadow-md),
    0 0 38px -10px color-mix(in srgb, var(--accent) 55%, transparent);
  text-align: center;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.gravity-hub:hover .gravity-hub__core {
  transform: scale(1.04);
}

.gravity-hub__core--photo {
  width: 148px;
  height: 202px;
  padding: 0;
  border-radius: 999px;
  background: #141824;
}

.gravity-hub__photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 48%;
  display: block;
}

.gravity-hub__vignette {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  box-shadow: inset 0 -20px 26px -10px rgba(6, 10, 24, 0.62);
  pointer-events: none;
}

.gravity-hub__monogram {
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.gravity-hub__clock {
  position: absolute;
  bottom: 4px;
  left: 50%;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 0.28rem;
  padding: 0.2rem 0.62rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent) 45%, var(--border));
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  backdrop-filter: blur(8px);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 700;
  white-space: nowrap;
  color: var(--accent-strong);
  transform: translateX(-50%);
}

.location-pill {
  display: inline-flex;
  align-items: flex-start;
  gap: 0.45rem;
  max-width: 196px;
  padding: 0.5rem 0.78rem;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--surface) 84%, transparent);
  backdrop-filter: blur(10px);
  color: var(--accent-strong);
  box-shadow: var(--shadow-sm);
}

.location-pill svg {
  margin-top: 0.15rem;
  flex-shrink: 0;
}

.location-pill strong {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1.25;
  color: var(--text);
}

.location-pill small {
  display: block;
  margin-top: 0.1rem;
  font-size: 0.66rem;
  line-height: 1.3;
  color: var(--muted);
}

/* ---------- Satellite Orbital Arc ---------- */
.satellite-arc {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 0.95rem;
}

.sat-node {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.sat-card--arc-top,
.sat-card--arc-bottom {
  transform: translateX(0);
}

.sat-card--arc-upper,
.sat-card--arc-lower {
  transform: translateX(12px);
}

.sat-node:hover {
  transform: translateX(4px) translateY(-2px);
}

.sat-card {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 0.68rem;
  padding: 0.54rem 0.84rem 0.54rem 0.56rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--sat-color) 28%, var(--border));
  background: color-mix(in srgb, var(--surface) 84%, transparent);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow-sm);
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    background-color 0.25s ease;
}

.sat-node:hover .sat-card {
  border-color: color-mix(in srgb, var(--sat-color) 65%, var(--border));
  box-shadow: 0 14px 30px -16px color-mix(in srgb, var(--sat-color) 70%, transparent);
}

.sat-orb {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 50%;
  background: color-mix(in srgb, var(--sat-color) 16%, var(--surface-2));
  border: 1px solid color-mix(in srgb, var(--sat-color) 45%, transparent);
  color: var(--sat-color);
  transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease;
}

.sat-node:hover .sat-orb {
  transform: scale(1.08);
  background: var(--sat-color);
  color: #ffffff;
}

.sat-meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.sat-meta small {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}

.sat-meta strong {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sat-arrow {
  margin-left: auto;
  flex-shrink: 0;
  color: var(--muted);
  transition: transform 0.2s ease, color 0.2s ease;
}

.sat-node:hover .sat-arrow {
  color: var(--sat-color);
  transform: translate(2px, -2px);
}

.sat-quick {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  flex-shrink: 0;
  padding: 0.48rem 0.72rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--surface) 84%, transparent);
  backdrop-filter: blur(10px);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-soft);
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.sat-quick:hover {
  transform: translateY(-1px);
  border-color: var(--sat-color);
  color: var(--sat-color);
}

/* ---------- Right: Gyroscope Capsule Composer ---------- */
.capsule-stage {
  position: relative;
  padding: 0.65rem;
}

.capsule-halo {
  position: absolute;
  border-radius: 44px;
  pointer-events: none;
}

.capsule-halo--outer {
  inset: -12px;
  border: 1.25px dashed color-mix(in srgb, var(--capsule-accent) 40%, var(--border));
  transform: rotate(-1.6deg);
  transition: border-color 0.35s ease;
}

.capsule-halo--inner {
  inset: 14px -10px -10px 14px;
  background: radial-gradient(
    ellipse at top right,
    color-mix(in srgb, var(--capsule-accent) 22%, transparent) 0%,
    transparent 65%
  );
  filter: blur(22px);
  z-index: 0;
}

.capsule-form {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: clamp(1.5rem, 3.2vw, 2.25rem);
  border-radius: 32px;
  border: 1px solid color-mix(in srgb, var(--capsule-accent) 32%, var(--border));
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  backdrop-filter: blur(18px);
  box-shadow:
    var(--shadow-lg),
    0 24px 60px -28px color-mix(in srgb, var(--capsule-accent) 36%, transparent);
}

.capsule-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.capsule-title {
  display: inline-flex;
  align-items: center;
  gap: 0.48rem;
  margin: 0;
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--text);
}

.capsule-title svg {
  color: var(--capsule-accent);
}

.capsule-sub {
  margin: 0.25rem 0 0;
  font-size: 0.84rem;
  color: var(--muted);
}

.orbit-dots {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding-top: 0.35rem;
}

.orbit-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--border-strong);
  transition: transform 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease;
}

.orbit-dot--lit {
  background: var(--capsule-accent);
  transform: scale(1.25);
  box-shadow: 0 0 10px var(--capsule-accent);
}

/* ---------- Topic Selector Pills ---------- */
.topic-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.topic-pill {
  padding: 0.36rem 0.82rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: color-mix(in srgb, var(--surface-2) 75%, transparent);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-soft);
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.topic-pill:hover {
  transform: translateY(-1px);
  border-color: var(--pill-color);
  color: var(--text);
}

.topic-pill--active {
  background: color-mix(in srgb, var(--pill-color) 16%, var(--surface));
  border-color: var(--pill-color);
  color: var(--pill-color);
}

/* ---------- Floating Underline Fields ---------- */
.line-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.1rem;
}

.line-field {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.32rem;
}

.line-field span {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--muted);
}

.line-field input,
.line-field textarea {
  width: 100%;
  padding: 0.55rem 0.1rem;
  border: 0;
  border-bottom: 1.5px solid var(--border-strong);
  border-radius: 0;
  background: transparent;
  font: inherit;
  font-size: 0.94rem;
  color: var(--text);
  resize: vertical;
  transition: border-color 0.2s ease;
}

.line-field input::placeholder,
.line-field textarea::placeholder {
  color: color-mix(in srgb, var(--muted) 72%, transparent);
}

.line-field input:focus,
.line-field textarea:focus {
  outline: none;
}

.line-field i {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--capsule-accent);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.line-field:focus-within i {
  transform: scaleX(1);
}

/* ---------- Channel Toggle & Submit Pill ---------- */
.capsule-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding-top: 0.25rem;
}

.channel-switch {
  display: inline-flex;
  padding: 0.25rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.channel-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.38rem 0.78rem;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--muted);
  transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.channel-btn--active {
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow-sm);
}

.capsule-submit {
  flex: 1;
  min-width: 170px;
}

html[data-theme='dark'] .sat-card,
html[data-theme='dark'] .sat-quick,
html[data-theme='dark'] .location-pill,
html[data-theme='dark'] .capsule-form {
  background: color-mix(in srgb, var(--surface) 74%, transparent);
}

@keyframes hub-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 980px) {
  .orbit-contact {
    grid-template-columns: 1fr;
  }

  .constellation {
    min-height: 0;
  }
}

@media (max-width: 640px) {
  .constellation {
    grid-template-columns: 1fr;
    gap: 1.4rem;
  }

  .constellation__svg {
    display: none;
  }

  .location-pill {
    max-width: 100%;
  }

  .sat-node {
    min-width: 0;
  }

  .sat-card--arc-top,
  .sat-card--arc-upper,
  .sat-card--arc-lower,
  .sat-card--arc-bottom {
    transform: none;
  }

  .capsule-halo--outer {
    inset: -6px;
  }

  .capsule-form {
    padding: 1.2rem 1.1rem;
    border-radius: 24px;
  }

  .line-grid {
    grid-template-columns: 1fr;
  }

  .capsule-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .channel-switch {
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gravity-hub__orbit {
    animation: none;
  }
}
</style>
