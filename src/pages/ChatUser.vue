<template>
  <div class="min-h-screen bg-gray-900 text-white p-6">
    <div class="max-w-2xl mx-auto">

      <!-- HEADER -->
      <h1 class="text-3xl font-bold mb-6 text-center">
        Chatbot Edukasi Pasien Kanker Payudara
      </h1>

      <!-- FAQ SECTION -->
      <div class="space-y-4 mb-10">
        <!-- <h2 class="text-xl font-semibold mb-2">Pertanyaan Populer</h2> -->

        <div v-for="(item, index) in faqs" :key="index" class="border border-gray-700 rounded-lg">
          <button @click="toggle(index)"
            class="w-full text-left p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition">
            {{ item.question }}
          </button>

          <div v-if="opened === index" class="p-3 bg-gray-700 text-gray-200">
            {{ item.answer }}
          </div>
        </div>
      </div>

      <!-- AI CHAT SECTION -->
      <div class="bg-gray-800 p-4 rounded-xl shadow-lg">
        <h2 class="text-xl font-semibold mb-4 text-center">Tanyakan Pertanyaan Anda</h2>

        <!-- INPUT -->
        <textarea v-model="userQuestion" rows="3" placeholder="Tulis pertanyaan tentang edukasi kanker..."
          class="w-full p-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>

        <!-- BUTTON -->
        <button @click="askAI"
          class="mt-3 w-full bg-blue-600 hover:bg-blue-500 p-3 rounded-lg font-semibold transition">
          Kirim Pertanyaan
        </button>

        <!-- LOADING -->
        <p v-if="loading" class="text-blue-400 mt-3">Sedang memproses...</p>

        <!-- OUTPUT -->
        <!-- OUTPUT -->
        <div v-if="aiAnswer" class="mt-6 p-4 bg-gray-900 border border-gray-700 rounded-lg space-y-6">
          <!-- JAWABAN -->
          <div>
            <h3 class="text-lg font-semibold mb-3 text-white">
              Jawaban
            </h3>

            <div class="space-y-3 text-gray-300 leading-relaxed">
              <p
  v-for="(point, i) in parsedAnswer.points"
  :key="i"
  v-html="formatText(point)"
></p>

            </div>
          </div>

          <!-- REFERENSI -->
          <div v-if="parsedAnswer.references.length">
            <h3 class="text-lg font-semibold mb-3 text-white">
              Referensi
            </h3>

            <ul class="list-disc list-inside space-y-1 text-gray-400 text-sm">
              <li v-for="(ref, i) in parsedAnswer.references" :key="i">
                {{ ref }}
              </li>
            </ul>
          </div>
        </div>


      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const opened = ref(null)
const userQuestion = ref("")
const aiAnswer = ref("")
const loading = ref(false)

const toggle = (i) => {
  opened.value = opened.value === i ? null : i
}

/* ===============================
   PARSE JAWABAN AI
================================ */
const parsedAnswer = computed(() => {
  if (!aiAnswer.value) {
    return { points: [], references: [] }
  }

  // Pisahkan referensi
  const parts = aiAnswer.value.split(/REFERENSI:/i)

  const answerText = parts[0] || ""
  const referenceText = parts[1] || ""

  // Pecah jawaban jadi poin (berdasarkan baris)
  const points = answerText
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0)

  // Pecah referensi
  const references = referenceText
    .split("\n")
    .map(ref => ref.replace(/^[-•]\s*/, "").trim())
    .filter(ref => ref.length > 0)

  return { points, references }
})

// KIRIM PERTANYAAN
const askAI = async () => {
  if (!userQuestion.value.trim()) return

  loading.value = true
  aiAnswer.value = ""

  try {
    const res = await fetch("http://localhost:3000/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: userQuestion.value })
    })

    const data = await res.json()
    aiAnswer.value = data.answer
  } catch (error) {
    aiAnswer.value = "Terjadi kesalahan. Pastikan server API berjalan."
  }

  loading.value = false
}

const formatText = (text) => {
  return text
    // ***text*** → bold kuat
    .replace(/\*\*\*(.*?)\*\*\*/g, '<strong class="font-extrabold">$1</strong>')
    // **text** → bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // *text* → italic
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
}

</script>
