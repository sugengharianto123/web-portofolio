<script setup>
import { reactive, ref } from 'vue'
import { Check, Copy, Mail, MapPin, Phone, Send } from '@lucide/vue'
import SocialLinks from './SocialLinks.vue'
import { profile } from '../data/profile'

const form = reactive({ name: '', email: '', message: '' })
const copied = ref(false)
const sent = ref(false)
let copyTimer = null
let sentTimer = null

async function copyEmail() {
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
      /* diabaikan */
    }
    textarea.remove()
  }

  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => (copied.value = false), 2000)
}

function sendMessage() {
  const subject = encodeURIComponent(`Pesan dari ${form.name} - Website Portofolio`)
  const body = encodeURIComponent(
    `Halo ${profile.name},\n\n${form.message}\n\nSalam,\n${form.name}\n${form.email}`,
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
      <div class="contact-card" v-reveal>
        <div class="contact-info">
          <span class="eyebrow contact-info__eyebrow">Kontak</span>
          <h2>Punya ide atau proyek? Mari bicarakan.</h2>
          <p class="contact-info__lead">
            Saya terbuka untuk peluang freelance, kerja sama jangka panjang, atau sekadar
            berdiskusi tentang web dan desain. Biasanya saya membalas dalam 1&times;24 jam.
          </p>

          <ul class="contact-list">
            <li class="contact-item">
              <span class="contact-item__icon">
                <Mail :size="18" aria-hidden="true" />
              </span>
              <div class="contact-item__text">
                <span class="contact-item__label">Email</span>
                <a :href="`mailto:${profile.email}`" class="contact-item__value">
                  {{ profile.email }}
                </a>
              </div>
              <button
                type="button"
                class="contact-copy"
                :aria-label="copied ? 'Email berhasil disalin' : 'Salin alamat email'"
                @click="copyEmail"
              >
                <Transition name="pop" mode="out-in">
                  <Check v-if="copied" key="check" :size="15" aria-hidden="true" />
                  <Copy v-else key="copy" :size="15" aria-hidden="true" />
                </Transition>
                <span>{{ copied ? 'Tersalin' : 'Salin' }}</span>
              </button>
            </li>

            <li class="contact-item">
              <span class="contact-item__icon">
                <Phone :size="18" aria-hidden="true" />
              </span>
              <div class="contact-item__text">
                <span class="contact-item__label">Telepon / WhatsApp</span>
                <a
                  :href="`tel:${profile.phone.replace(/\s+/g, '')}`"
                  class="contact-item__value"
                >
                  {{ profile.phone }}
                </a>
              </div>
            </li>

            <li class="contact-item">
              <span class="contact-item__icon">
                <MapPin :size="18" aria-hidden="true" />
              </span>
              <div class="contact-item__text">
                <span class="contact-item__label">Lokasi</span>
                <span class="contact-item__value">{{ profile.location }}</span>
              </div>
            </li>
          </ul>

          <div class="contact-info__social">
            <span>Ikuti saya</span>
            <SocialLinks inverted />
          </div>
        </div>

        <form class="contact-form" @submit.prevent="sendMessage">
          <h3>Kirim Pesan</h3>
          <p class="contact-form__desc">
            Isi formulir di bawah, nanti aplikasi email Anda akan terbuka dengan pesan yang
            sudah terisi otomatis.
          </p>

          <div class="form-field">
            <label for="contact-name">Nama</label>
            <input
              id="contact-name"
              v-model.trim="form.name"
              type="text"
              name="name"
              placeholder="Nama Anda"
              autocomplete="name"
              required
            />
          </div>

          <div class="form-field">
            <label for="contact-email">Email</label>
            <input
              id="contact-email"
              v-model.trim="form.email"
              type="email"
              name="email"
              placeholder="nama@email.com"
              autocomplete="email"
              required
            />
          </div>

          <div class="form-field">
            <label for="contact-message">Pesan</label>
            <textarea
              id="contact-message"
              v-model.trim="form.message"
              name="message"
              rows="4"
              placeholder="Ceritakan singkat tentang proyek atau ide Anda..."
              required
            ></textarea>
          </div>

          <button type="submit" class="btn btn--primary btn--block">
            <Send :size="17" aria-hidden="true" />
            {{ sent ? 'Membuka aplikasi email…' : 'Kirim Pesan' }}
          </button>

          <p class="contact-form__note" role="status">
            <template v-if="sent">
              Jika aplikasi email tidak terbuka, kirim langsung ke
              <a :href="`mailto:${profile.email}`">{{ profile.email }}</a
              >.
            </template>
            <template v-else>
              Formulir ini tidak menyimpan data; pesan dikirim lewat aplikasi email Anda.
            </template>
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-card {
  display: grid;
  grid-template-columns: minmax(0, 0.96fr) minmax(0, 1.04fr);
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-lg);
}

/* ---------- Panel informasi (gradient) ---------- */
.contact-info {
  position: relative;
  overflow: hidden;
  padding: clamp(1.75rem, 4vw, 2.75rem);
  color: #fff;
  background: linear-gradient(140deg, #4338ca 0%, #6d28d9 48%, #0e7490 100%);
}

.contact-info::before {
  content: '';
  position: absolute;
  top: -90px;
  right: -90px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.24), transparent 65%);
  pointer-events: none;
}

.contact-info::after {
  content: '';
  position: absolute;
  bottom: -110px;
  left: -60px;
  width: 240px;
  height: 240px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 50%;
  pointer-events: none;
}

.contact-info > * {
  position: relative;
  z-index: 1;
}

.contact-info__eyebrow {
  color: #e0e7ff;
}

.contact-info__eyebrow::before {
  background: #fff;
  opacity: 0.85;
}

.contact-info h2 {
  margin-bottom: 0.9rem;
  font-size: clamp(1.6rem, 2.8vw, 2.15rem);
  text-wrap: balance;
  color: #fff;
}

.contact-info__lead {
  margin-bottom: 1.6rem;
  font-size: 0.96rem;
  color: rgba(255, 255, 255, 0.86);
}

.contact-list {
  display: grid;
  gap: 0.7rem;
  margin-bottom: 1.7rem;
}

.contact-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem;
  padding: 0.7rem 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.1);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}

.contact-item__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
}

.contact-item__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.contact-item__label {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.7);
}

.contact-item__value {
  font-size: 0.9rem;
  font-weight: 600;
  color: #fff;
  overflow-wrap: anywhere;
  transition: opacity 0.2s ease;
}

a.contact-item__value:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.contact-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  flex-shrink: 0;
  margin-left: auto;
  padding: 0.35rem 0.62rem;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  font-size: 0.72rem;
  font-weight: 600;
  color: #fff;
  transition: background-color 0.2s ease;
}

.contact-copy:hover {
  background: rgba(255, 255, 255, 0.24);
}

.contact-info__social {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem;
}

.contact-info__social > span {
  font-size: 0.82rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.74);
}

/* ---------- Formulir ---------- */
.contact-form {
  padding: clamp(1.75rem, 4vw, 2.75rem);
  background: var(--surface);
}

.contact-form h3 {
  margin-bottom: 0.4rem;
  font-size: 1.3rem;
}

.contact-form__desc {
  margin-bottom: 1.4rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.form-field label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-soft);
}

.form-field input,
.form-field textarea {
  width: 100%;
  padding: 0.78rem 0.95rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface-2);
  color: var(--text);
  font: inherit;
  font-size: 0.92rem;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.form-field input::placeholder,
.form-field textarea::placeholder {
  color: var(--muted);
  opacity: 0.8;
}

.form-field input:focus,
.form-field textarea:focus {
  outline: none;
  border-color: var(--accent);
  background: var(--surface);
  box-shadow: var(--ring);
}

.form-field textarea {
  min-height: 118px;
  resize: vertical;
}

.contact-form .btn {
  margin-top: 0.3rem;
}

.contact-form__note {
  margin: 0.85rem 0 0;
  font-size: 0.78rem;
  line-height: 1.55;
  text-align: center;
  color: var(--muted);
}

.contact-form__note a {
  font-weight: 600;
  color: var(--accent-strong);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.pop-enter-active,
.pop-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.pop-enter-from,
.pop-leave-to {
  opacity: 0;
  transform: scale(0.6);
}

@media (max-width: 900px) {
  .contact-card {
    grid-template-columns: 1fr;
  }
}
</style>
