
<script setup>
import { useGlobalStore } from '../stores/global';
import api from '../api.js';
import { Notyf } from 'notyf';

const notyf = new Notyf();

const { user } = useGlobalStore();

const props = defineProps({
  post: Object
});

console.log(user)
console.log(props)

const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

const emit = defineEmits([ 'refresh']);

async function removePost() {
  if (confirm(`Are you sure you want to delete "${props.post.title}"?`)) {
    try {

      let url = `/posts/deletePost/${props.post._id}`;

      if(user?.isAdmin){

        url = `/posts/adminDelete/${props.post._id}`;
      }


         await api.delete(url)

        notyf.success("Post deleted");

        emit('refresh');

      

    } catch (error) {
      notyf.error("Permission denied or server error.");
    }
  }
}
console.log(props.post)
</script>

<template>
	<div class="row g-4">
      <div class="col mb-5">
        <div class="card h-100 shadow-sm border-0 transition-hover">
          <div class="bg-secondary-subtle d-flex align-items-center justify-content-center" style="height: 300px;">
            <i class="bi bi-postcard text-secondary" style="font-size: 3rem;"></i>
          </div>
          
          <div class="card-body p-4">
            <div class="d-flex justify-content-between mb-2">
              <span class="badge bg-primary-subtle text-primary rounded-pill px-3">{{post.category}}</span>
              <small class="text-muted">{{ formatDate(post.createdAt)}}</small>
            </div>

            <h5 class="card-title fw-bold">{{post.title}}</h5>
            <p class="card-text text-muted">
              {{post.content}}
            </p>
          </div>

          <div class="card-footer bg-transparent border-top-0 p-4 pt-0 d-flex justify-content-between align-items-center">
            <div class="d-flex align-items-center">
              <div class="bg-dark rounded-circle me-2" style="width: 30px; height: 30px;"></div>
              <small class="fw-bold">{{post.author.username}}</small>
            </div>

              <div>
            	 <button 
                v-if="user?.id === post.author._id || user?.isAdmin" 
               @click="removePost" 
               class="btn btn-outline-danger btn-sm rounded-pill px-3 me-3"
               >
                  Delete
                </button>
                <router-link 
                  :to="{ name: 'EditPost', params: { id: post._id } }" 
                  class="btn btn-outline-primary btn-sm rounded-pill px-3"
                  v-if="user?.id === post.author._id"
                >
                  Edit
                </router-link>
              </div>

            <router-link :to="{name: 'ViewPost', params: {id: post._id}}" class="btn btn-outline-primary btn-sm rounded-pill px-3">Read More</router-link>

          </div>
        </div>	
      </div>
    </div>	
</template>

<style scoped>
.card {
  transition: transform 0.2s ease-in-out;
}
.card:hover {
  transform: translateY(-5px);
}
</style>