<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../api';
import { Notyf } from 'notyf';

const route = useRoute(); 
const router = useRouter();
const notyf = new Notyf();

const title = ref("");
const category = ref("");
const content = ref("");


const postId = ref("");
const isSubmitting = ref(false);

onMounted(async () => {
    try {
        const id = route.params.id;
        console.log("URL ID:", id);

        const { data } = await api.get(`/posts/postDetails/${id}`);

        if (data && data.title) {
            console.log("Match found!", data.title);
            title.value = data.title; 
            category.value = data.category;
            content.value = data.content;
            postId.value = data._id;
        } else {
            console.error("No match found in the list for ID:", id);
            notyf.error("Could not find that specific movie.");
        }
    } catch (error) {
        console.error("Error loading posts details:", error);
    }
});

async function handleUpdate() {
    isSubmitting.value = true;
    try {
        await api.patch(`/posts/editPost/${postId.value}`, {
            title: title.value,
            category: category.value,
            content: content.value
        });
        notyf.success("Success");
        router.push('/feed');
    } catch (error) {
        console.log(error)
        notyf.error("Failed to update access not valid");
    } finally {
        isSubmitting.value = false;
    }
}
</script>

<template>
  <div class="container my-5">
    <div class="row justify-content-center">
      <div class="col-lg-8">
    
        <div class="card shadow border-0">
          <div class="card-header py-1 border-0"></div>
          
          <div class="card-body p-4 p-md-5">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <h2 class="fw-bold mb-0 text-center">Update Post</h2>
              <span class="badge bg-secondary">{{postId}}</span>
            </div>

            <form @submit.prevent="handleUpdate">
              <div class="mb-4">
                <label class="form-label fw-bold">Title</label>
                <input 
                  type="text" 
                  v-model="title"
                  class="form-control" 
                  placeholder="Post Title"
                  value="Mastering Modern Web Design" 
                >
              </div>

              <div class="row mb-4">
                <div class="col-md-6">
                  <label class="form-label fw-bold">Category</label>
                  <select v-model="category" class="form-select">
                    <option value="Web Design">Web Design</option>
                    <option value="Javascript">Javascript</option>
                    <option value="VueJS">VueJS</option>
                    <option value="Bootstrap">Bootstrap</option>
                  </select>
                </div>
              </div>

              <div class="mb-4">
                <label class="form-label fw-bold">Post Body</label>
                <textarea 
                  class="form-control" 
                  v-model="content"
                  rows="12"
                >{{content}}</textarea>
              </div>

                <div class="d-flex gap-2 justify-content-end pt-4">
                  <router-link type="button" class="btn btn-light px-4" :to="{name: 'Blog'}">Cancel</router-link>
                  <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
                  {{ isSubmitting ? 'Updating...' : 'Save Changes' }}
                  </button>
                </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
