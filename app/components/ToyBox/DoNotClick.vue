<script setup lang="ts">
import { ref, nextTick, watch, onUnmounted } from 'vue'

// --- TYPE DEFINITIONS ---
interface ScriptSegment {
  text: string
  isPunch?: boolean
  speedMod?: number
  delay?: number
  strikeDelay?: number
}

interface ScriptLine {
  lineDelay: number
  segments: ScriptSegment[]
}

const stage = ref(0)
const isExploding = ref(false)
const isBroken = ref(false)
const showTitle = ref(false)
const buttonState = ref('hidden')
const showModal = ref(false)
const isSending = ref(false)
const voidContainer = ref<HTMLElement | null>(null) // Ref for scrolling

// Form State
const form = ref({
  email: '',
  message:
    "I'm sorry for deleting your site. I know it could never make up for what I've done, but I would like to offer you a job.",
  website_url: '', // Honeypot
  confirm_email: '', // Honeypot
})

const lines = ref<
  { segments: { text: string; isPunch: boolean; isStruck: boolean }[] }[]
>([])
const cursorLineIndex = ref(0)
const cursorActive = ref(false)
const cursorBlink = ref(false)

const messages = [
  'Do Not Click',
  "Seriously, don't",
  "I'm warning you",
  'Okay, last chance',
  '💥',
]

// --- SCROLL HELPER ---
const scrollToBottom = () => {
  if (voidContainer.value) {
    voidContainer.value.scrollTop = voidContainer.value.scrollHeight
  }
}

// --- SCROLL LOCKING ---
watch(isBroken, (broken) => {
  if (broken) {
    document.body.style.overflow = 'hidden'
    document.body.style.height = '100vh'
    document.body.style.touchAction = 'none'
  } else {
    document.body.style.overflow = ''
    document.body.style.height = ''
    document.body.style.touchAction = ''
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  document.body.style.height = ''
  document.body.style.touchAction = ''
})

// --- SCRIPTS ---
const introScript = [
  {
    lineDelay: 600,
    segments: [{ text: 'You clicked the button.', isPunch: false }],
  },
  {
    lineDelay: 300,
    segments: [{ text: 'REPEATEDLY!!!', isPunch: true, speedMod: 0.2 }],
  },
  {
    lineDelay: 600,
    segments: [
      {
        text: 'Even after I specifically asked you not to.',
        isPunch: false,
        speedMod: 1.0,
      },
    ],
  },
  {
    lineDelay: 400,
    segments: [
      { text: 'I gave you so many opportunities to stop.', isPunch: false },
    ],
  },
  {
    lineDelay: 600,
    segments: [
      { text: "But you just REALLY couldn't help yourself", isPunch: false },
      { text: ', COULD YOU?', isPunch: true, delay: 300 },
    ],
  },
  {
    lineDelay: 400,
    segments: [
      { text: 'And now my whole website is offline...', isPunch: false },
    ],
  },
  {
    lineDelay: 500,
    segments: [
      {
        text: 'Do you have any idea how long it took to center that div!?',
        isPunch: true,
        speedMod: 0.4,
      },
    ],
  },
  {
    lineDelay: 800,
    segments: [
      { text: 'I have a wife and ', isPunch: false },
      { text: 'kids', isPunch: false, strikeDelay: 600, speedMod: 1.2 },
      {
        text: ' a growing flock of wild birds to support.',
        isPunch: false,
        delay: 400,
        speedMod: 0.6,
      },
    ],
  },
  {
    lineDelay: 1200,
    segments: [
      { text: 'Well... ', isPunch: false, speedMod: 1.5 },
      {
        text: 'I hope you learned a valuable lesson.',
        isPunch: false,
        delay: 600,
      },
    ],
  },
]

const beggingScript = [
  {
    lineDelay: 600,
    segments: [
      { text: "But why wouldn't you be sorry?", isPunch: false, speedMod: 1.0 },
    ],
  },
  {
    lineDelay: 400,
    segments: [{ text: "Didn't you read about the div?", isPunch: false }],
  },
  {
    lineDelay: 600,
    segments: [
      { text: 'And what about... ' },
      { text: ' THE BIRDS!?', isPunch: true, delay: 400 },
    ],
  },
  {
    lineDelay: 1000,
    segments: [
      {
        text: "I'll just have to take matters into my own hands.",
        isPunch: false,
      },
    ],
  },
  {
    lineDelay: 1000,
    segments: [
      { text: 'p-p-please ', isPunch: false, speedMod: 0.4 },
      { text: 'PLEASE ', isPunch: true, speedMod: 0.2 },
      { text: 'pretty please ', isPunch: false, speedMod: 0.3 },
      { text: "JUST SAY YOU'RE SORRY!!!", isPunch: true, speedMod: 0.1 },
    ],
  },
]

const nuclearScript = [
  { lineDelay: 600, segments: [{ text: 'Okay fine.', isPunch: false }] },
  {
    lineDelay: 600,
    segments: [{ text: "You've left me with no choice.", isPunch: false }],
  },
  {
    lineDelay: 600,
    segments: [
      {
        text: "But don't say I didn't warn you...",
        isPunch: false,
        speedMod: 1.2,
      },
    ],
  },
]

// --- LOGIC ---
const handleClick = () => {
  if (isBroken.value || stage.value === messages.length - 1) return
  stage.value++
  if (stage.value === messages.length - 1) triggerSequence()
}

const triggerSequence = async () => {
  isExploding.value = true
  await new Promise((resolve) => setTimeout(resolve, 1500))
  isBroken.value = true
  isExploding.value = false
  await new Promise((resolve) => setTimeout(resolve, 500))
  showTitle.value = true
  await new Promise((resolve) => setTimeout(resolve, 500))
  await runTypewriter(introScript)
  await new Promise((resolve) => setTimeout(resolve, 300))
  buttonState.value = 'choice_1'
  await nextTick(() => scrollToBottom()) // Ensure buttons are seen
}

const handleNotSorry = async () => {
  buttonState.value = 'hidden'
  await runTypewriter(beggingScript)
  await new Promise((resolve) => setTimeout(resolve, 500))
  buttonState.value = 'choice_2'
  await nextTick(() => scrollToBottom())
}

const handleRefuse = async () => {
  buttonState.value = 'hidden'
  await runTypewriter(nuclearScript)
  cursorBlink.value = true
  await new Promise((resolve) => setTimeout(resolve, 1500))
  buttonState.value = 'failsafe'
  await nextTick(() => scrollToBottom())
}

const handleOpenModal = () => {
  showModal.value = true
}

const handleSendEmail = async () => {
  isSending.value = true

  try {
    const response = await fetch('/api/send-apology', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value),
    })

    const result = await response.json()

    if (!response.ok || result.error) {
      throw new Error(result.error?.message || result.error || 'Unknown error')
    }

    showModal.value = false
    restore()
  } catch (error) {
    console.error('Failed to send:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    alert(`Email failed: ${message}. I'm restoring the site anyway!`)
    showModal.value = false
    restore()
  } finally {
    isSending.value = false
  }
}

const runTypewriter = async (script: ScriptLine[]) => {
  cursorActive.value = true
  for (let l = 0; l < script.length; l++) {
    const lineDef = script[l]
    if (!lineDef) continue

    // Add new line
    const newLineIndex = lines.value.push({ segments: [] }) - 1
    cursorLineIndex.value = newLineIndex

    await nextTick()
    scrollToBottom() // Scroll on new line

    cursorBlink.value = true
    await new Promise((r) => setTimeout(r, lineDef.lineDelay))
    cursorBlink.value = false

    const currentLine = lines.value[newLineIndex]
    if (!currentLine) continue

    for (const segDef of lineDef.segments) {
      const segIndex =
        currentLine.segments.push({
          text: '',
          isPunch: segDef.isPunch ?? false,
          isStruck: false,
        }) - 1
      const currentSegment = currentLine.segments[segIndex]
      if (!currentSegment) continue

      if (segDef.delay) {
        cursorBlink.value = true
        await new Promise((r) => setTimeout(r, segDef.delay))
        cursorBlink.value = false
      }

      const chars = segDef.text.split('')
      const baseSpeed = segDef.isPunch ? 40 : 60 + Math.random() * 50
      const modifier = segDef.speedMod ?? 1.0

      for (const char of chars) {
        currentSegment.text += char
        const finalSpeed = baseSpeed * modifier
        await new Promise((r) => setTimeout(r, finalSpeed))

        // Scroll continuously during typing to catch line wraps
        // We throttle this slightly by only doing it every few chars implicitly via the delay
        scrollToBottom()
      }

      if (segDef.strikeDelay) {
        cursorBlink.value = true
        await new Promise((r) => setTimeout(r, segDef.strikeDelay))
        currentSegment.isStruck = true
        cursorBlink.value = false
      }
    }
    cursorBlink.value = true
    await new Promise((r) => setTimeout(r, 400))
  }
}

const restore = () => {
  isBroken.value = false
  isExploding.value = false
  showTitle.value = false
  buttonState.value = 'hidden'
  lines.value = []
  cursorActive.value = false
  stage.value = 0
  showModal.value = false
}
</script>

<template>
  <div class="do-not-click">
    <button
      type="button"
      class="trigger-btn"
      :class="{
        shaking: stage > 1 && stage < 4,
        gone: isExploding || isBroken,
      }"
      @click="handleClick"
    >
      {{ messages[stage] }}
    </button>

    <Teleport to="body">
      <div v-if="isExploding || isBroken" class="transition-container">
        <div class="black-void" :class="{ 'fade-in': isExploding }" />
        <div v-if="isExploding" class="expanding-emoji">💥</div>

        <div v-if="isBroken" ref="voidContainer" class="void-layout">
          <div class="void-inner">
            <h1 class="void-title glitch" :class="{ visible: showTitle }">
              Great job.
            </h1>

            <div class="terminal-container" role="log" aria-live="polite">
              <div
                v-for="(line, lIndex) in lines"
                :key="lIndex"
                class="terminal-line"
              >
                <span
                  v-for="(seg, sIndex) in line.segments"
                  :key="sIndex"
                  :class="{ punch: seg.isPunch, struck: seg.isStruck }"
                  >{{ seg.text }}</span
                >
                <span
                  v-if="cursorActive && lIndex === cursorLineIndex"
                  class="cursor-block"
                  :class="{ blinking: cursorBlink }"
                />
              </div>
            </div>

            <div class="button-container">
              <div
                class="button-group"
                :class="{ visible: buttonState === 'choice_1' }"
              >
                <button
                  type="button"
                  class="action-btn restore-btn"
                  @click="restore"
                >
                  I'm sorry, put it back
                </button>
                <button
                  type="button"
                  class="action-btn defiance-btn"
                  @click="handleNotSorry"
                >
                  I'm not sorry
                </button>
              </div>

              <div
                class="button-group"
                :class="{ visible: buttonState === 'choice_2' }"
              >
                <button
                  type="button"
                  class="action-btn restore-btn"
                  @click="restore"
                >
                  Ugh fine, I'm sorry
                </button>
                <button
                  type="button"
                  class="action-btn defiance-btn"
                  @click="handleRefuse"
                >
                  I refuse to apologize
                </button>
              </div>

              <div
                class="button-group"
                :class="{ visible: buttonState === 'failsafe' }"
              >
                <button
                  type="button"
                  class="action-btn failsafe-btn"
                  @click="handleOpenModal"
                >
                  I'm super duper sorry you can have your website back
                </button>
              </div>
            </div>

            <div class="modal-overlay" :class="{ visible: showModal }">
              <div
                class="modal-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
              >
                <h2 id="modal-title">Final Chance.</h2>
                <p class="modal-subtitle">
                  Submit your apology to bring the site back online.
                </p>

                <form class="apology-form" @submit.prevent="handleSendEmail">
                  <div
                    style="
                      display: none;
                      visibility: hidden;
                      opacity: 0;
                      position: absolute;
                      left: -9999px;
                    "
                  >
                    <label for="website_url">Website</label>
                    <input
                      v-model="form.website_url"
                      type="text"
                      name="website_url"
                      tabindex="-1"
                      autocomplete="off"
                    />
                  </div>

                  <div class="form-group">
                    <label for="apology-email">Your Email</label>
                    <input
                      id="apology-email"
                      v-model="form.email"
                      type="email"
                      placeholder="so I can reply to your job offer..."
                      required
                    />
                  </div>

                  <div class="form-group">
                    <label for="apology-message">Your Apology (Required)</label>
                    <textarea
                      id="apology-message"
                      v-model="form.message"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    class="submit-btn"
                    :disabled="isSending"
                  >
                    {{ isSending ? 'Restoring...' : 'Send Apology & Fix Site' }}
                  </button>
                </form>

                <button
                  type="button"
                  class="close-text"
                  @click="showModal = false"
                >
                  Nevermind, keep it broken.
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style lang="scss" scoped>
/* --- Triggers --- */
.trigger-btn {
  background: transparent;
  padding: 1.75rem;
  border-radius: 0.25rem;
  border: none;
  font-family: var(--font-mono, monospace);
  font-size: 2.75rem;
  color: #fff;
  cursor: pointer;
  transition: color 0.2s ease;
  user-select: none;
  position: relative;
  z-index: 50;
  &:hover {
    color: #ef4444;
  }
  &.shaking {
    color: #ef4444;
    font-weight: bold;
    display: inline-block;
    animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  }
  &.gone {
    opacity: 0;
    pointer-events: none;
  }

  @media (max-width: 640px) {
    font-size: 1.5rem;
    padding: 1rem;
  }
}

/* --- Container --- */
.transition-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100dvh;
  z-index: 9999;
  pointer-events: none;
}

.black-void {
  position: absolute;
  inset: 0;
  background-color: #000;
  opacity: 1;
}
.black-void.fade-in {
  animation: simple-fade-in 1.5s ease-in-out forwards;
}
.expanding-emoji {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(1);
  font-size: 2rem;
  z-index: 10;
  will-change: transform, opacity;
  animation: expand-and-dissolve 1.5s ease-in forwards;
}

/* --- Void Layout --- */
.void-layout {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  pointer-events: auto;
  color: #e2e8f0;
  z-index: 20;
  padding: 1rem;
  overflow-y: auto;
  scroll-behavior: smooth; /* Smooth scrolling for the auto-scroll */
  -webkit-overflow-scrolling: touch;

  @media (min-width: 768px) {
    align-items: center;
    padding: 2rem;
  }
}

.void-inner {
  width: 100%;
  max-width: 650px;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 2rem;
  padding-bottom: 6rem;
}

.void-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: #fff;
  font-family: var(--font-mono, monospace);
  text-align: center;
  opacity: 0;

  @media (min-width: 768px) {
    font-size: 3rem;
    margin-bottom: 3rem;
  }

  &.visible {
    animation: flicker-in 1.5s steps(20, end) forwards;
  }
}

/* --- Terminal Styles --- */
.terminal-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 3rem;
  font-family: var(--font-mono, monospace);
  text-align: left;
}
.terminal-line {
  font-size: 1rem;
  color: #94a3b8;
  line-height: 1.5;
  min-height: 1.5rem;
  white-space: pre-wrap;
  display: block;
  @media (min-width: 768px) {
    font-size: 1.1rem;
  }
}

.punch {
  color: #ef4444;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.struck {
  text-decoration: line-through;
  color: #64748b;
  text-decoration-color: #ef4444;
  text-decoration-thickness: 2px;
}
.cursor-block {
  display: inline-block;
  width: 1ch;
  height: 1lh;
  background-color: #ef4444;
  vertical-align: text-bottom;
  margin-left: 2px;
  &.blinking {
    animation: blink 1s step-end infinite;
  }
}

/* --- Button Layout --- */
.button-container {
  min-height: 80px;
  width: 100%;
  display: flex;
  justify-content: center;
}
.button-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
  opacity: 0;
  pointer-events: none;
  transform: translateY(10px);
  transition:
    opacity 0.5s ease-out,
    transform 0.5s ease-out;
  display: none;
  &.visible {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
    display: flex;
  }

  @media (max-width: 400px) {
    flex-direction: column;
    align-items: stretch;
    .action-btn {
      width: 100%;
      text-align: center;
    }
  }
}

.action-btn {
  background: transparent;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  font-family: var(--font-mono, monospace);
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
  line-height: 1.4;

  @media (min-width: 768px) {
    padding: 0.75rem 1.5rem;
    font-size: 0.9rem;
  }
}
.restore-btn {
  border: 1px solid #38bdf8;
  color: #38bdf8;
  &:hover {
    background: #38bdf8;
    color: #000;
    transform: translateY(-2px);
  }
}
.defiance-btn {
  border: 1px solid #ef4444;
  color: #ef4444;
  &:hover {
    background: #ef4444;
    color: #000;
    transform: translateY(-2px);
  }
}

/* --- FULL WIDTH FINAL BUTTON --- */
.failsafe-btn {
  border: 1px solid #eab308;
  color: #eab308;
  font-weight: bold;
  /* CHANGE: Width is now 100% and text wraps properly */
  width: 100%;
  max-width: none;
  white-space: normal;
  text-align: center;
  display: block;

  &:hover {
    background: #eab308;
    color: #000;
    transform: scale(1.02);
  }
}

/* --- Modal Styles --- */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: flex-start;
  padding-top: 10vh;
  justify-content: center;
  z-index: 100;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  padding-left: 1rem;
  padding-right: 1rem;

  @media (min-width: 768px) {
    align-items: center;
    padding-top: 0;
  }

  &.visible {
    opacity: 1;
    pointer-events: auto;
  }
}

.modal-card {
  background: #0f0f0f;
  border: 1px solid #333;
  padding: 1.5rem;
  border-radius: 8px;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (min-width: 768px) {
    padding: 2rem;
  }

  h2 {
    font-family: var(--font-mono, monospace);
    color: #fff;
    margin: 0;
    font-size: 1.5rem;
  }
  .modal-subtitle {
    color: #94a3b8;
    font-size: 0.9rem;
    margin-top: -0.5rem;
  }
}

.apology-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    label {
      color: #ef4444;
      font-size: 0.8rem;
      font-weight: bold;
      text-transform: uppercase;
    }
    input,
    textarea {
      background: #000;
      border: 1px solid #333;
      color: #fff;
      padding: 0.75rem;
      border-radius: 4px;
      font-family: sans-serif;
      transition: border-color 0.2s;
      width: 100%;
      &:focus {
        outline: none;
        border-color: #ef4444;
      }
    }
    textarea {
      min-height: 100px;
      resize: vertical;
    }
  }
}

.submit-btn {
  background: #ef4444;
  color: white;
  border: none;
  padding: 1rem;
  font-weight: bold;
  cursor: pointer;
  text-transform: uppercase;
  border-radius: 4px;
  transition: background 0.2s;
  width: 100%;
  &:hover {
    background: #dc2626;
  }
  &:disabled {
    background: #555;
    cursor: not-allowed;
  }
}

.close-text {
  background: none;
  border: none;
  color: #64748b;
  text-decoration: underline;
  cursor: pointer;
  font-size: 0.8rem;
  align-self: center;
  &:hover {
    color: #fff;
  }
}

/* --- Animations --- */
@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
@keyframes simple-fade-in {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
@keyframes expand-and-dissolve {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(300);
    opacity: 0;
  }
}
@keyframes shake {
  10%,
  90% {
    transform: translate3d(-1px, 0, 0);
  }
  20%,
  80% {
    transform: translate3d(2px, 0, 0);
  }
  30%,
  50%,
  70% {
    transform: translate3d(-4px, 0, 0);
  }
  40%,
  60% {
    transform: translate3d(4px, 0, 0);
  }
}
@keyframes flicker-in {
  0% {
    opacity: 0;
  }
  10.1% {
    opacity: 1;
  }
  10.2% {
    opacity: 0;
  }
  20.1% {
    opacity: 1;
  }
  20.6% {
    opacity: 0;
  }
  30.1% {
    opacity: 1;
  }
  30.6% {
    opacity: 0;
  }
  45.1% {
    opacity: 1;
  }
  50% {
    opacity: 1;
  }
  55.1% {
    opacity: 0;
  }
  57.1% {
    opacity: 1;
  }
  60.1% {
    opacity: 0;
  }
  65.1% {
    opacity: 1;
  }
  75.1% {
    opacity: 0;
  }
  77.1% {
    opacity: 1;
  }
  85.1% {
    opacity: 0;
  }
  86.1% {
    opacity: 1;
  }
  100% {
    opacity: 1;
  }
}
</style>
