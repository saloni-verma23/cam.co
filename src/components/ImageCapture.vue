<script setup lang="ts">
import { ref, onMounted } from 'vue';

const image = ref<string | null>(null);
const video = ref<HTMLVideoElement | null>(null);

onMounted(async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ video: true });
  if (video.value) {
    video.value.srcObject = stream;
  }
})

const captureImage = () => {
  if(!video.value) return;

  const canvas = document.createElement("canvas");
  canvas.width = video.value.videoWidth;
  canvas.height = video.value.videoHeight;

  const ctx = canvas.getContext("2d");
  ctx?.drawImage(video.value, 0, 0);

  image.value = canvas.toDataURL("image/png");
}
</script>

<template>
  <div class="h-screen w-screen bg-blue-100 flex items-center justify-center">
    <div class="bg-white rounded-2xl shadow-xl p-8">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">Camera Capture</h1>
        <p class="text-gray-600">Take a photo using your webcam</p>
      </div>

      <!-- Camera Feed and Captured Image - Horizontal Layout -->
      <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Video Feed -->
          <div class="space-y-4">
            <h2 class="text-lg font-semibold text-gray-800">Live Camera</h2>
            <div class="relative rounded-xl overflow-hidden shadow-lg border-4 border-gray-200">
              <video 
                ref="video" 
                autoplay 
                playsinline 
                class="w-full aspect-video object-cover bg-gray-900"
              ></video>
            </div>
          </div>

          <!-- Captured Image -->
          <div v-if="image" class="space-y-4">
            <h2 class="text-lg font-semibold text-gray-800">Captured Image</h2>
            <div class="rounded-xl overflow-hidden shadow-lg border-4 border-green-200">
              <img 
                :src="image" 
                alt="Captured" 
                class="w-full aspect-video object-cover"
              >
            </div>
          </div>
        </div>

        <!-- Capture Button -->
        <div class="flex justify-center">
          <button 
            @click="captureImage"
            class="bg-blue-800 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transform transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <span class="flex items-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Capture Photo
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>