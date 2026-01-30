<script setup lang="ts">
import { ref, nextTick } from 'vue'

const stage = ref(0)
const isExploding = ref(false)
const isBroken = ref(false)
const showTitle = ref(false)
const showButton = ref(false)

// State for the terminal renderer
const lines = ref<{ segments: { text: string; isPunch: boolean }[] }[]>([])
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

const fullScript = [
  {
    lineDelay: 400,
    segments: [{ text: 'You clicked the button.', isPunch: false }],
  },
  {
    lineDelay: 600,
    segments: [{ text: 'REPEATEDLY!!!', isPunch: true }],
  },
  {
    lineDelay: 600,
    segments: [{ text: 'Even after I asked you not to.', isPunch: false }],
  },
  {
    lineDelay: 600,
    segments: [
      { text: 'I gave you so many opportunities to stop.', isPunch: false },
    ],
  },
  {
    lineDelay: 800,
    segments: [
      { text: "But you just REALLY couldn't help yourself", isPunch: false },
      { text: ', COULD YOU?', isPunch: true, delay: 500 },
    ],
  },
  {
    lineDelay: 1500,
    segments: [
      { text: 'Well... ', isPunch: false },
      {
        text: 'I hope you learned a valuable lesson.',
        isPunch: false,
        delay: 800,
      },
    ],
  },
]

const handleClick = () => {
  if (isBroken.value || stage.value === messages.length - 1) return
  stage.value++
  if (stage.value === messages.length - 1) triggerSequence()
}

const triggerSequence = async () => {
  // 1. Explosion
  isExploding.value = true
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // 2. Void
  isBroken.value = true
  isExploding.value = false

  // 3. Title
  await new Promise((resolve) => setTimeout(resolve, 500))
  showTitle.value = true

  // 4. Start Terminal Sequence
  await new Promise((resolve) => setTimeout(resolve, 1000))
  runTypewriter()
}

const runTypewriter = async () => {
  cursorActive.value = true

  // Use index loop to sync with cursorLineIndex
  for (let l = 0; l < fullScript.length; l++) {
    const lineDef = fullScript[l]

    // TS FIX: Guard against lineDef being undefined
    if (!lineDef) continue

    // A. Create new empty line in the Reactive Array
    // We get the index of the new line so we can retrieve the Reactive Proxy
    const newLineIndex = lines.value.push({ segments: [] }) - 1
    cursorLineIndex.value = l

    // Force DOM update
    await nextTick()

    // B. Wait "on the new line" before typing (Cursor Blinking)
    cursorBlink.value = true
    await new Promise((r) => setTimeout(r, lineDef.lineDelay))
    cursorBlink.value = false

    // TS FIX: Retrieve the reactive line object safely
    const currentLine = lines.value[newLineIndex]
    if (!currentLine) continue

    // C. Process Segments
    for (const segDef of lineDef.segments) {
      // Add empty segment to reactive array
      const segIndex =
        currentLine.segments.push({ text: '', isPunch: segDef.isPunch }) - 1

      // TS FIX: Retrieve the reactive segment object safely
      const currentSegment = currentLine.segments[segIndex]
      if (!currentSegment) continue

      // If delay exists (mid-line pause)
      if (segDef.delay) {
        cursorBlink.value = true
        await new Promise((r) => setTimeout(r, segDef.delay))
        cursorBlink.value = false
      }

      // D. Type characters
      const chars = segDef.text.split('')
      for (const char of chars) {
        // Safe modification of the reactive proxy
        currentSegment.text += char

        // --- SPEED CONTROL ---
        const speed = segDef.isPunch ? 40 : 60 + Math.random() * 50

        await new Promise((r) => setTimeout(r, speed))
      }
    }

    // E. Line finished. Blink before moving on.
    cursorBlink.value = true
    await new Promise((r) => setTimeout(r, 400))
  }

  // 5. Done typing. Reveal button.
  await new Promise((resolve) => setTimeout(resolve, 500))
  showButton.value = true
}

const restore = () => {
  isBroken.value = false
  isExploding.value = false
  showTitle.value = false
  showButton.value = false
  lines.value = []
  cursorActive.value = false
  stage.value = 0
}
</script>

<template>
  <div class="do-not-click">
    <button
      @click="handleClick"
      class="trigger-btn"
      :class="{
        shaking: stage > 1 && stage < 4,
        gone: isExploding || isBroken,
      }"
    >
      {{ messages[stage] }}
    </button>

    <Teleport to="body">
      <div v-if="isExploding || isBroken" class="transition-container">
        <div class="black-void" :class="{ 'fade-in': isExploding }"></div>
        <div v-if="isExploding" class="expanding-emoji">💥</div>

        <div v-if="isBroken" class="void-layout">
          <div class="void-inner">
            <h1 class="void-title glitch" :class="{ visible: showTitle }">
              Great job.
            </h1>

            <div class="terminal-container">
              <div
                v-for="(line, lIndex) in lines"
                :key="lIndex"
                class="terminal-line"
              >
                <span
                  v-for="(seg, sIndex) in line.segments"
                  :key="sIndex"
                  :class="{ punch: seg.isPunch }"
                  >{{ seg.text }}</span
                >

                <span
                  v-if="cursorActive && lIndex === cursorLineIndex"
                  class="cursor-block"
                  :class="{ blinking: cursorBlink }"
                ></span>
              </div>
            </div>

            <div class="button-wrapper" :class="{ visible: showButton }">
              <button @click="restore" class="undo-btn">
                I'm sorry, put it back
              </button>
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
  background: none;
  border: none;
  font-family: var(--font-mono, monospace);
  font-size: 0.75rem;
  color: #64748b;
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
}

/* --- Container --- */
.transition-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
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
  align-items: center;
  justify-content: center;
  pointer-events: auto;
  color: #e2e8f0;
  z-index: 20;
  padding: 2rem;
}

.void-inner {
  width: 100%;
  max-width: 650px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.void-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 3rem;
  color: #fff;
  font-family: var(--font-mono, monospace);
  text-align: center;
  opacity: 0;
  &.visible {
    animation: flicker-in 1.5s steps(20, end) forwards;
  }
}

/* --- Terminal Styling --- */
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
  font-size: 1.1rem;
  color: #94a3b8;
  line-height: 1.4;
  min-height: 1.5rem;
  white-space: pre-wrap;
  display: block;
}

.punch {
  color: #ef4444;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Block Cursor */
.cursor-block {
  display: inline-block;
  width: 0.6em;
  height: 1.1em;
  background-color: #ef4444;
  vertical-align: text-bottom;
  margin-left: 2px;

  &.blinking {
    animation: blink 1s step-end infinite;
  }
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

/* --- Button --- */
.button-wrapper {
  opacity: 0;
  transform: translateY(20px);
  transition: all 1s ease-out;
  &.visible {
    opacity: 1;
    transform: translateY(0);
  }
}

.undo-btn {
  background: transparent;
  border: 1px solid #38bdf8;
  color: #38bdf8;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  font-family: var(--font-mono, monospace);
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;
  &:hover {
    background: #38bdf8;
    color: #000;
    transform: translateY(-2px);
  }
}

/* --- Animations --- */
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
  10% {
    opacity: 0;
  }
  10.1% {
    opacity: 1;
  }
  10.2% {
    opacity: 0;
  }
  20% {
    opacity: 0;
  }
  20.1% {
    opacity: 1;
  }
  20.6% {
    opacity: 0;
  }
  30% {
    opacity: 0;
  }
  30.1% {
    opacity: 1;
  }
  30.5% {
    opacity: 1;
  }
  30.6% {
    opacity: 0;
  }
  45% {
    opacity: 0;
  }
  45.1% {
    opacity: 1;
  }
  50% {
    opacity: 1;
  }
  55% {
    opacity: 1;
  }
  55.1% {
    opacity: 0;
  }
  57% {
    opacity: 0;
  }
  57.1% {
    opacity: 1;
  }
  60% {
    opacity: 1;
  }
  60.1% {
    opacity: 0;
  }
  65% {
    opacity: 0;
  }
  65.1% {
    opacity: 1;
  }
  75% {
    opacity: 1;
  }
  75.1% {
    opacity: 0;
  }
  77% {
    opacity: 0;
  }
  77.1% {
    opacity: 1;
  }
  85% {
    opacity: 1;
  }
  85.1% {
    opacity: 0;
  }
  86% {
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
