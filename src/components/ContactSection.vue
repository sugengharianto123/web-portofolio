<script setup>
import { computed, reactive, ref } from 'vue'
import { Check, Copy, Mail, MapPin, Phone, Radio, Send } from '@lucide/vue'
import SectionHeading from './SectionHeading.vue'
import SocialLinks from './SocialLinks.vue'
import { useCosmos } from '../composables/useCosmos'
import { profile } from '../data/profile'

const { triggerShockwave, triggerWarp } = useCosmos()

const form = reactive({ name: '', email: '', message: '' })
const copied = ref(false)
const sent = ref(false)
let copyTimer = null
let sentTimer = null

const signalStrength = computed(() => {
  let score = 0
  if (form.name.length >= 2) score += 33
  if (form.email.includes('@')) score += 33
  if (form.message.length >= 6) score += 34
  return score
})

const signalLabel = computed(() => {
  if (sent.value) return 'TRANSMITTING // WARP BEAM ACTIVE'
  if (signalStrength.value >= 100) return 'SIGNAL LOCKED // READY TO TRANSMIT'
  if (signalStrength.value > 0) return `CHARGING CARRIER // ${signalStrength.value}%`
  return 'BEACON STANDBY // AWAITING INPUT'
})

const pulseDuration = computed(() => {
  if (sent.value) return '0.9s'
  if (signalStrength.value >= 100) return '1.4s'
  if (signalStrength.value > 0) return '2.1s'
  return '3.4s'
})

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

  if (e?.clientX) triggerShockwave(e.clientX, e.clientY, '#22d3ee')
  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => (copied.value = false), 2000)
}

function sendMessage(e) {
  triggerWarp(850)
  const rect = e?.currentTarget?.getBoundingClientRect?.()
  if (rect) {
    triggerShockwave(rect.left + rect.width / 2, rect.top + rect.height / 2, '#a78bfa')
  }

  const subject = encodeURIComponent(`Transmission from ${form.name} - Portfolio`)
  const body = encodeURIComponent(
    `Hi ${profile.name},\n\n${form.message}\n\nBest,\n${form.name}\n${form.email}`,
  )

  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`

  sent.value = true
  clearTimeout(sentTimer)
  sentTimer = setTimeout(() => (sent.value = false), 5000)
}
</script>

<template>
  <section id="contact" class="section contact">
    <div class="container">
      <div class="beacon-grid" v-reveal>
        <!-- Left: Pulsar Dish & Coordinates -->
        <div class="beacon-info">
          <div class="radar" :style="{ '--pulse-dur': pulseDuration }" aria-hidden="true">
            <span class="radar__wave radar__wave--1"></span>
            <span class="radar__wave radar__wave--2"></span>
            <span class="radar__wave radar__wave--3"></span>
            <span class="radar__core">
              <Radio :size="24" />
            </span>
          </div>

          <SectionHeading
            eyebrow="Signal Beacon"
            title="Transmit across space."
            description="Open for collaborations, roles, or tech conversations—expect a reply within 24 hours."
          />

          <ul class="coord-list">
            <li class="coord-item">
              <span class="coord-item__orb">
                <Mail :size="16" aria-hidden="true" />
              </span>
              <div class="coord-item__text">
                <small>FREQUENCY // EMAIL</small>
                <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
              </div>
              <button
                type="button"
                class="coord-copy"
                :aria-label="copied ? 'Email copied' : 'Copy email address'"
                @click="copyEmail($event)"
              >
                <Check v-if="copied" :size="14" aria-hidden="true" />
                <Copy v-else :size="14" aria-hidden="true" />
                <span>{{ copied ? 'Copied' : 'Copy' }}</span>
              </button>
            </li>

            <li class="coord-item">
              <span class="coord-item__orb">
                <Phone :size="16" aria-hidden="true" />
              </span>
              <div class="coord-item__text">
                <small>COMMS // WHATSAPP</small>
                <a :href="`tel:${profile.phone.replace(/\s+/g, '')}`">{{ profile.phone }}</a>
              </div>
            </li>

            <li class="coord-item">
              <span class="coord-item__orb">
                <MapPin :size="16" aria-hidden="true" />
              </span>
              <div class="coord-item__text">
                <small>SECTOR // BASE</small>
                <span>{{ profile.location }}</span>
              </div>
            </li>
          </ul>

          <div class="beacon-social">
            <span>Channels</span>
            <SocialLinks />
          </div>
        </div>

        <!-- Right: Translucent Subspace Transmitter Console -->
        <form class="transmitter" @submit.prevent="sendMessage($event)">
          <div class="transmitter__telemetry">
            <span class="telemetry-status">
              <span
                class="telemetry-dot"
                :class="{ 'telemetry-dot--locked': signalStrength >= 100 || sent }"
                aria-hidden="true"
              ></span>
              {{ signalLabel }}
            </span>
            <div class="signal-meter" aria-hidden="true">
              <span
                class="signal-meter__fill"
                :style="{ width: `${signalStrength}%` }"
              ></span>
            </div>
          </div>

          <div class="form-field">
            <label for="contact-name">Callsign / Name</label>
            <input
              id="contact-name"
              v-model.trim="form.name"
              type="text"
              name="name"
              placeholder="Your name"
              autocomplete="name"
              required
            />
          </div>

          <div class="form-field">
            <label for="contact-email">Return Frequency / Email</label>
            <input
              id="contact-email"
              v-model.trim="form.email"
              type="email"
              name="email"
              placeholder="you@domain.com"
              autocomplete="email"
              required
            />
          </div>

          <div class="form-field">
            <label for="contact-message">Transmission Payload</label>
            <textarea
              id="contact-message"
              v-model.trim="form.message"
              name="message"
              rows="4"
              placeholder="Tell me about your idea, role, or project..."
              required
            ></textarea>
          </div>

          <button type="submit" class="btn btn--primary btn--transmit">
            <Send :size="17" aria-hidden="true" />
            {{ sent ? 'Launching Email Client…' : 'Transmit Signal' }}
          </button>

          <p class="transmitter__note" role="status">
            <template v-if="sent">
              If your email app didn't open, beam directly to
              <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>.
            </template>
            <template v-else>
              Opens your default email client directly with your message pre-filled.
            </template>
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.beacon-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr);
  align-items: start;
  gap: clamp(2.25rem, 5vw, 4.5rem);
}

/* ---------- Radar Dish & Coordinates ---------- */
.radar {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 78px;
  height: 78px;
  margin-bottom: 1.25rem;
}

.radar__core {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, rgba(255, 255, 255, 0.35), var(--accent-soft));
  border: 1.5px solid color-mix(in srgb, var(--accent) 55%, var(--border));
  color: var(--accent-strong);
  box-shadow: 0 0 28px -6px var(--accent);
}

.radar__wave {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1.5px solid var(--accent);
  opacity: 0;
  animation: radar-ping var(--pulse-dur, 3.2s) ease-out infinite;
}

.radar__wave--2 {
  animation-delay: calc(var(--pulse-dur, 3.2s) * -0.33);
}

.radar__wave--3 {
  animation-delay: calc(var(--pulse-dur, 3.2s) * -0.66);
}

.beacon-info :deep(.section-heading) {
  margin-bottom: 1.75rem;
}

.coord-list {
  display: grid;
  gap: 1rem;
  margin-bottom: 1.85rem;
}

.coord-item {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.coord-item__orb {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid color-mix(in srgb, var(--accent) 36%, var(--border));
  background: color-mix(in srgb, var(--surface) 75%, transparent);
  backdrop-filter: blur(6px);
  color: var(--accent-strong);
}

.coord-item__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.coord-item__text small {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--muted);
}

.coord-item__text a,
.coord-item__text span {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
}

.coord-item__text a:hover {
  color: var(--accent-strong);
}

.coord-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-left: auto;
  padding: 0.32rem 0.72rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 80%, transparent);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-soft);
  transition:
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.coord-copy:hover {
  transform: translateY(-1px);
  border-color: var(--accent);
  color: var(--accent-strong);
}

.beacon-social {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem;
}

.beacon-social > span {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ---------- Subspace Transmitter Console ---------- */
.transmitter {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
  padding: clamp(1.35rem, 3.2vw, 2.2rem);
  border-left: 2px solid color-mix(in srgb, var(--accent) 55%, transparent);
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--surface) 62%, transparent) 0%,
    color-mix(in srgb, var(--accent) 5%, transparent) 100%
  );
  backdrop-filter: blur(12px);
}

.transmitter__telemetry {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}

.telemetry-status {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--accent-strong);
}

.telemetry-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #f59e0b;
  transition:
    background-color 0.25s ease,
    box-shadow 0.25s ease;
}

.telemetry-dot--locked {
  background: var(--success);
  box-shadow: 0 0 10px var(--success);
}

.signal-meter {
  width: 100%;
  height: 3px;
  overflow: hidden;
  border-radius: 99px;
  background: color-mix(in srgb, var(--border-strong) 55%, transparent);
}

.signal-meter__fill {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: var(--gradient);
  transition: width 0.28s ease;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.38rem;
}

.form-field label {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text-soft);
}

.form-field input,
.form-field textarea {
  width: 100%;
  padding: 0.75rem 0.95rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--surface) 72%, transparent);
  font: inherit;
  font-size: 0.95rem;
  color: var(--text);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.form-field textarea {
  resize: vertical;
  min-height: 108px;
}

.form-field input:focus,
.form-field textarea:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--surface);
  box-shadow: var(--ring);
}

.btn--transmit {
  width: 100%;
  margin-top: 0.25rem;
}

.transmitter__note {
  margin: 0;
  font-size: 0.8rem;
  color: var(--muted);
  text-align: center;
}

.transmitter__note a {
  color: var(--accent-strong);
  font-weight: 600;
  text-decoration: underline;
}

@keyframes radar-ping {
  0% {
    transform: scale(0.7);
    opacity: 0.78;
  }
  100% {
    transform: scale(1.65);
    opacity: 0;
  }
}

@media (max-width: 880px) {
  .beacon-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .radar__wave {
    animation: none;
  }
}
</style>
