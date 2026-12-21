<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowRight, Mail, Orbit, Sparkles } from '@lucide/vue'
import SocialLinks from './SocialLinks.vue'
import { useCosmos } from '../composables/useCosmos'
import { profile } from '../data/profile'
import { assetUrl } from '../utils/asset'

const { triggerWarp } = useCosmos()

const roles = profile.roles?.length ? profile.roles : [profile.role]
const roleIndex = ref(0)
const currentRole = computed(() => roles[roleIndex.value])
const roleArticle = computed(() => (/^[aeiou]/i.test(currentRole.value) ? 'An' : 'A'))
let roleTimer = null

const tilt = ref({ x: 0, y: -1.2 })
const magPrimary = ref({ x: 0, y: 0 })
const magSecondary = ref({ x: 0, y: 0 })

function onVisualMove(e) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = e.currentTarget.getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width - 0.5
  const py = (e.clientY - rect.top) / rect.height - 0.5
  tilt.value = {
    x: Number((-py * 10).toFixed(2)),
    y: Number((px * 11).toFixed(2)),
  }
}

function resetVisualTilt() {
  tilt.value = { x: 0, y: -1.2 }
}

function onMagnet(e, targetRef) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = e.currentTarget.getBoundingClientRect()
  const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24
  const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28
  targetRef.value = { x: Number(dx.toFixed(1)), y: Number(dy.toFixed(1)) }
}

function resetMagnet(targetRef) {
  targetRef.value = { x: 0, y: 0 }
}

function jumpToProjects() {
  triggerWarp(700)
}

// Isi kartu kode di bagian hero
const codeCard = {
  name: 'Sugeng Harianto',
  stack: ['Vue', 'Laravel', 'Oracle', 'Java', 'Go'],
  location: 'Surabaya, Indonesia',
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || roles.length < 2) return
  roleTimer = setInterval(() => {
    roleIndex.value = (roleIndex.value + 1) % roles.length
  }, 2800)
})

onBeforeUnmount(() => clearInterval(roleTimer))
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero__inner">
      <div class="hero__content">
        <p class="hero__telemetry" v-reveal="20">
          <Orbit :size="14" aria-hidden="true" />
          <span>SURABAYA, INDONESIA</span>
        </p>

        <h1 v-reveal="60">
          Hi, I'm <span class="gradient-text">{{ profile.name }}</span
          >.
        </h1>

        <p class="hero__role" v-reveal="120">
          <span class="hero__role-label">{{ roleArticle }}</span>
          <Transition name="role" mode="out-in">
            <strong :key="currentRole" class="hero__role-text gradient-text">
              {{ currentRole }}
            </strong>
          </Transition>
          <span class="hero__cursor" aria-hidden="true"></span>
        </p>

        <p class="hero__tagline" v-reveal="180">{{ profile.tagline }}</p>

        <div class="hero__actions" v-reveal="240">
          <a
            href="#projects"
            class="btn btn--primary btn--magnetic"
            :style="{ transform: `translate(${magPrimary.x}px, ${magPrimary.y}px)` }"
            @mousemove="onMagnet($event, magPrimary)"
            @mouseleave="resetMagnet(magPrimary)"
            @click="jumpToProjects"
          >
            View Projects
            <ArrowRight :size="18" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            class="btn btn--ghost btn--magnetic"
            :style="{ transform: `translate(${magSecondary.x}px, ${magSecondary.y}px)` }"
            @mousemove="onMagnet($event, magSecondary)"
            @mouseleave="resetMagnet(magSecondary)"
            @click="jumpToProjects"
          >
            <Mail :size="18" aria-hidden="true" />
            Contact Me
          </a>
        </div>

        <div class="hero__social" v-reveal="300">
          <span>Find me on</span>
          <SocialLinks />
        </div>
      </div>

      <div
        class="hero__visual"
        v-reveal="180"
        @mousemove="onVisualMove"
        @mouseleave="resetVisualTilt"
      >
        <div class="hero__glow" aria-hidden="true"></div>

        <!-- Astronomical Eclipse Dial & Satellites -->
        <svg class="eclipse-dial" viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <circle
            cx="200"
            cy="200"
            r="176"
            stroke="currentColor"
            stroke-width="1"
            stroke-dasharray="2 10"
            opacity="0.45"
          />
          <circle
            cx="200"
            cy="200"
            r="152"
            stroke="url(#eclipse-grad)"
            stroke-width="2"
            stroke-dasharray="140 80 40 90"
            opacity="0.7"
          />
          <defs>
            <linearGradient id="eclipse-grad" x1="40" y1="40" x2="360" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38bdf8" />
              <stop offset="50%" stop-color="#8b5cf6" />
              <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.1" />
            </linearGradient>
          </defs>
        </svg>

        <div class="hero__orbit hero__orbit--outer" aria-hidden="true">
          <span class="hero__moon hero__moon--cyan"></span>
        </div>
        <div class="hero__orbit hero__orbit--inner" aria-hidden="true">
          <span class="hero__moon hero__moon--amber"></span>
        </div>

        <div
          class="code-card"
          :style="{ transform: `perspective(950px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }"
        >
          <div class="code-card__bar" aria-hidden="true">
            <span class="code-dot code-dot--red"></span>
            <span class="code-dot code-dot--yellow"></span>
            <span class="code-dot code-dot--green"></span>
            <span class="code-card__file">ProblemSolver.java</span>
            <span class="code-card__hud">JAVA</span>
          </div>

          <pre class="code-card__body" aria-hidden="true"><code><span class="tok-key">public class</span> <span class="tok-var">ProblemSolver</span> {
  <span class="tok-type">String</span> <span class="tok-prop">name</span> = <span class="tok-str">"{{ codeCard.name }}"</span>;
  <span class="tok-type">String</span> <span class="tok-prop">role</span> =
      <span class="tok-str">"Software Engineer, Problem Solver "</span> +
      <span class="tok-str">"&amp; AI-Augmented Developer"</span>;
  <span class="tok-type">String</span>[] <span class="tok-prop">stack</span> = {<template v-for="(tech, index) in codeCard.stack" :key="tech"><span class="tok-str">"{{ tech }}"</span>{{ index < codeCard.stack.length - 1 ? ',' : '' }}{{ index === 2 ? '\n                    ' : index < codeCard.stack.length - 1 ? ' ' : '' }}</template>};
  <span class="tok-type">String</span> <span class="tok-prop">location</span> = <span class="tok-str">"{{ codeCard.location }}"</span>;
}</code></pre>

          <div class="code-card__footer" aria-hidden="true">
            <img
              v-if="profile.avatar"
              :src="assetUrl(profile.avatar)"
              :alt="`Photo of ${codeCard.name}`"
              class="code-card__avatar code-card__avatar--img"
            />
            <span v-else class="code-card__avatar">
              <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <circle cx="20" cy="15" r="6.4" fill="currentColor" />
                <path
                  d="M6.4 40c.6-9.6 6-15.6 13.6-15.6S32.9 30.4 33.6 40Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <div>
              <strong>{{ codeCard.name }}</strong>
              <small>{{ codeCard.location }}</small>
            </div>
            <span class="code-card__status">
              <span class="status-dot"></span>
              Open to work
            </span>
          </div>
        </div>

        <div class="float-card float-card--top" aria-hidden="true">
          <Sparkles :size="15" />
          Clean &amp; maintainable code
        </div>
        <div class="float-card float-card--bottom" aria-hidden="true">
          <span class="float-card__code">✦</span>
          Full-Stack &amp; Data
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding-top: clamp(3rem, 7vw, 5.25rem);
  padding-bottom: clamp(4rem, 8vw, 6.25rem);
  overflow: hidden;
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2.5rem, 4vw, 3.5rem);
}

.hero__telemetry {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0 0 0.85rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-strong);
}

.status-dot {
  position: relative;
  display: inline-block;
  flex-shrink: 0;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--success);
  animation: pulse-ring 2.2s ease-out infinite;
}

.hero h1 {
  margin-bottom: 0.9rem;
}

.hero__role {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.45rem;
  margin: 0 0 1.05rem;
  min-height: 2.2em;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 2.4vw, 1.7rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--text);
}

.hero__role-label {
  font-weight: 600;
  color: var(--muted);
}

.hero__role-text {
  display: inline-block;
  font-weight: 800;
}

.hero__cursor {
  display: inline-block;
  width: 3px;
  height: 1.05em;
  border-radius: 2px;
  background: var(--accent);
  transform: translateY(2px);
  animation: blink 1.05s steps(2, start) infinite;
}

.hero__tagline {
  max-width: 540px;
  margin-bottom: 1.9rem;
  font-size: clamp(1rem, 1.4vw, 1.1rem);
  color: var(--text-soft);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 2.1rem;
}

.hero__social {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem;
}

.hero__social > span {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--muted);
}

.btn--magnetic {
  transition:
    transform 0.16s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.2s ease,
    filter 0.2s ease;
}

.hero__hint {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin: 1.25rem 0 0;
  font-family: var(--font-mono);
  font-size: 0.71rem;
  color: var(--muted);
  opacity: 0.82;
}

.hero__hint-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-2);
  box-shadow: 0 0 8px var(--accent-2);
}

/* ---------- Visual kanan ---------- */
.hero__visual {
  position: relative;
  justify-self: end;
  width: 100%;
  max-width: 520px;
  min-width: 0;
  padding: 0.75rem;
}

.hero__glow {
  position: absolute;
  inset: 10% 0 4% 8%;
  z-index: 0;
  border-radius: 40px;
  background: var(--gradient);
  opacity: 0.25;
  filter: blur(48px);
}

.eclipse-dial {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 0;
  width: 92%;
  max-width: 440px;
  height: auto;
  color: var(--accent);
  transform: translate(-50%, -50%);
  pointer-events: none;
  animation: hero-spin 64s linear infinite reverse;
}

.code-card__hud {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--accent-strong);
}

.hero__orbit {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 0;
  border-radius: 50%;
  border: 1px dashed color-mix(in srgb, var(--accent) 32%, transparent);
  pointer-events: none;
}

.hero__orbit--outer {
  width: 94%;
  max-width: 460px;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  animation: hero-spin 36s linear infinite;
}

.hero__orbit--inner {
  width: 80%;
  max-width: 390px;
  aspect-ratio: 1;
  border-style: solid;
  border-color: color-mix(in srgb, var(--accent-2) 22%, transparent);
  transform: translate(-50%, -50%);
  animation: hero-spin 22s linear infinite reverse;
}

.hero__moon {
  position: absolute;
  top: -5px;
  left: 50%;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  transform: translateX(-50%);
}

.hero__moon--cyan {
  background: #22d3ee;
  box-shadow: 0 0 12px rgba(34, 211, 238, 0.85);
}

.hero__moon--amber {
  width: 8px;
  height: 8px;
  top: auto;
  bottom: -4px;
  background: #a78bfa;
  box-shadow: 0 0 12px rgba(167, 139, 250, 0.85);
}

.code-card {
  --code-bg: #ffffff;
  --code-bar-bg: #f1f5f9;
  --code-border: #e2e8f0;
  --code-divider: #e2e8f0;
  --code-text: #334155;
  --code-file-bg: #e2e8f0;
  --code-file-text: #64748b;
  --code-footer-bg: #f8fafc;
  --code-name: #0f172a;
  --code-muted: #64748b;
  --code-key: #7c3aed;
  --code-var: #0369a1;
  --code-type: #0284c7;
  --code-prop: #1d4ed8;
  --code-str: #15803d;
  --code-avatar-bg: #e2e8f0;
  --code-status-bg: rgba(16, 185, 129, 0.1);
  --code-status-border: rgba(16, 185, 129, 0.28);
  --code-status-text: #047857;
  --code-shadow:
    0 30px 70px -32px rgba(15, 23, 42, 0.3),
    0 0 0 1px rgba(15, 23, 42, 0.03);

  position: relative;
  z-index: 1;
  overflow: hidden;
  border: 1px solid var(--code-border);
  border-radius: 20px;
  color: var(--code-text);
  background: var(--code-bg);
  box-shadow: var(--code-shadow);
  transform: rotate(-1.2deg);
  transition:
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    color 0.3s ease;
}

html[data-theme='dark'] .code-card {
  --code-bg: #0b1222;
  --code-bar-bg: rgba(15, 23, 42, 0.85);
  --code-border: rgba(148, 163, 184, 0.22);
  --code-divider: rgba(148, 163, 184, 0.14);
  --code-text: #cbd5e1;
  --code-file-bg: rgba(148, 163, 184, 0.12);
  --code-file-text: #94a3b8;
  --code-footer-bg: rgba(15, 23, 42, 0.55);
  --code-name: #f1f5f9;
  --code-muted: #94a3b8;
  --code-key: #c084fc;
  --code-var: #7dd3fc;
  --code-type: #7dd3fc;
  --code-prop: #93c5fd;
  --code-str: #86efac;
  --code-avatar-bg: #1e293b;
  --code-status-bg: rgba(16, 185, 129, 0.12);
  --code-status-border: rgba(16, 185, 129, 0.3);
  --code-status-text: #6ee7b7;
  --code-shadow:
    0 36px 80px -32px rgba(15, 23, 42, 0.6),
    0 0 0 1px rgba(15, 23, 42, 0.04);
}

.code-card:hover {
  transform: rotate(0deg) translateY(-4px);
}

.code-card__bar {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.85rem 1.1rem;
  background: var(--code-bar-bg);
  border-bottom: 1px solid var(--code-divider);
  transition: background-color 0.3s ease;
}

.code-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
}

.code-dot--red {
  background: #ff5f57;
}

.code-dot--yellow {
  background: #febc2e;
}

.code-dot--green {
  background: #28c840;
}

.code-card__file {
  margin-left: 0.65rem;
  padding: 0.16rem 0.55rem;
  border-radius: 6px;
  background: var(--code-file-bg);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--code-file-text);
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

.code-card__body {
  margin: 0;
  padding: 1.3rem 1.15rem;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: clamp(0.68rem, 0.85vw, 0.76rem);
  line-height: 1.85;
  color: var(--code-text);
  tab-size: 2;
  transition: color 0.3s ease;
}

.code-card__body code {
  font-family: inherit;
}

.tok-key {
  color: var(--code-key);
}

.tok-var {
  color: var(--code-var);
}

.tok-prop {
  color: var(--code-prop);
}

.tok-type {
  color: var(--code-type);
}

.tok-str {
  color: var(--code-str);
}

.code-card__footer {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.95rem 1.5rem;
  border-top: 1px solid var(--code-divider);
  background: var(--code-footer-bg);
  transition: background-color 0.3s ease;
}

.code-card__avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  overflow: hidden;
  border-radius: 13px;
  color: #fff;
  background:
    radial-gradient(110% 110% at 18% 0%, rgba(255, 255, 255, 0.38), transparent 52%),
    linear-gradient(140deg, #4f46e5 0%, #7c3aed 48%, #06b6d4 100%);
  box-shadow:
    0 8px 18px -8px rgba(79, 70, 229, 0.65),
    inset 0 1px 0 rgba(255, 255, 255, 0.3),
    inset 0 0 0 1px rgba(255, 255, 255, 0.12);
}

.code-card__avatar svg {
  display: block;
  width: 100%;
  height: 100%;
}

.code-card__avatar--img {
  object-fit: cover;
  object-position: center 22%;
  color: transparent;
  background: var(--code-avatar-bg);
}

.code-card__footer strong {
  display: block;
  font-size: 0.88rem;
  line-height: 1.3;
  color: var(--code-name);
  transition: color 0.3s ease;
}

.code-card__footer small {
  display: block;
  font-size: 0.75rem;
  color: var(--code-muted);
  transition: color 0.3s ease;
}

.code-card__status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-left: auto;
  padding: 0.3rem 0.65rem;
  border: 1px solid var(--code-status-border);
  border-radius: 999px;
  background: var(--code-status-bg);
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--code-status-text);
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;
}

.code-card__status .status-dot {
  width: 7px;
  height: 7px;
  animation: none;
}

.float-card {
  position: absolute;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: var(--shadow-md);
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--text);
  animation: float-soft 5s ease-in-out infinite;
}

.float-card--top {
  top: -0.9rem;
  right: 1.1rem;
  color: var(--accent-strong);
}

.float-card--top svg {
  color: var(--accent);
}

.float-card--bottom {
  bottom: -1.15rem;
  left: 0.4rem;
  animation-delay: -2.5s;
}

.float-card__code {
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--accent);
}

.role-enter-active,
.role-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.role-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.role-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@keyframes hero-spin {
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__orbit--outer,
  .hero__orbit--inner {
    animation: none;
  }
}

@media (max-width: 960px) {
  .hero__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 3rem;
  }

  .hero__visual {
    width: 100%;
    max-width: 560px;
    margin-inline: auto;
  }
}

@media (max-width: 560px) {
  .hero__visual {
    padding-block: 1.2rem 1.4rem;
  }

  .float-card {
    padding: 0.42rem 0.68rem;
    font-size: 0.7rem;
  }

  .float-card--top {
    top: 0;
    right: 0.35rem;
  }

  .float-card--bottom {
    bottom: 0;
    left: 0.35rem;
  }

  .code-card__body {
    padding: 1rem 0.85rem;
    font-size: 0.64rem;
    -webkit-overflow-scrolling: touch;
  }

  .code-card__footer {
    padding: 0.85rem 1.1rem;
  }

  .code-card__status {
    display: none;
  }

  .hero__actions {
    width: 100%;
  }

  .hero__actions .btn {
    flex: 1 1 140px;
    justify-content: center;
  }
}
</style>
