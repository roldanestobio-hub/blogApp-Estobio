
<script setup>
import { ref, onMounted } from 'vue';
import api from '../api.js';
import PostCard from '../components/PostCard.vue';

const posts = ref([]);
const isLoading = ref(true);

async function fetchPosts() {
  isLoading.value = true;
  try {
    const response = await api.get('/posts/details');
    console.log(response.data)
    posts.value = response.data;
  } catch (error) {

    console.error("Fetch error:", error);
  } finally {
    isLoading.value = false;
  }
}

onMounted(fetchPosts);
  
</script>


<template>
  <div class="container my-5">
    <header class="mb-5 text-center">
        <h1 class="display-5 fw-bold mb-3">Latest Stories</h1>
        <p class="text-muted mx-auto" style="max-width: 600px;">
          Explore the latest insights, tutorials, and news from our community.
        </p>
        <hr class="w-25 mx-auto text-primary" style="height: 3px;">
    </header>
    
    <div v-if="isLoading" class="text-center my-5">
      <div class="spinner-border text-success" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-2 text-muted">Load Post list...</p>
    </div>

    <div v-else-if="posts.length === 0" class="text-center my-5">
      <h4 class="text-muted">No posts found.</h4>
      <p>Check back later for new releases!</p>
    </div>

    <div v-else class="row justify-content-center">
       <div class="col-lg-9">
        <PostCard 
          v-for="post in posts" 
          :key="post._id" 
          :post="post" 
          @refresh="fetchPosts"
        />
      </div>
    </div>
  </div>
</template>

