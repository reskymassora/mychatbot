<template>
  <div class="min-h-screen bg-gray-900 text-white p-6">
    <div class="max-w-xl mx-auto bg-gray-800 p-6 rounded-lg shadow-lg">

      <h1 class="text-2xl font-bold mb-4 text-center">
        Upload Dokumen Edukasi Kanker
      </h1>

      <form @submit.prevent="uploadFile">
        <label class="block mb-3">Pilih Dokumen (PDF/DOCX/TXT):</label>

        <input
          type="file"
          @change="onFileChange"
          accept=".pdf,.docx,.txt"
          class="block w-full text-gray-200 bg-gray-700 border border-gray-600 rounded p-2"
        />

        <button
          type="submit"
          class="mt-4 w-full bg-blue-600 hover:bg-blue-500 p-3 rounded-lg font-semibold"
          :disabled="loading"
        >
          {{ loading ? "Mengupload..." : "Upload Dokumen" }}
        </button>
      </form>

      <p v-if="status" class="mt-4 p-3 bg-gray-700 rounded">
        {{ status }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const file = ref(null);
const status = ref("");
const loading = ref(false);

const onFileChange = (e) => {
  file.value = e.target.files[0];
};

const uploadFile = async () => {
  if (!file.value) {
    status.value = "Silakan pilih file terlebih dahulu.";
    return;
  }

  loading.value = true;
  status.value = "";

  const formData = new FormData();
  formData.append("file", file.value);

  try {
    const res = await fetch("http://localhost:3000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    status.value = data.message || "Upload selesai.";
  } catch (err) {
    status.value = "Gagal mengupload dokumen.";
  }

  loading.value = false;
};
</script>
