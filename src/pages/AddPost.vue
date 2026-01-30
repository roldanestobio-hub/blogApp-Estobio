
<script setup>
import { ref, computed } from "vue";
import { Notyf } from "notyf";
import { useRouter } from "vue-router";
import api from "../api";

const notyf = new Notyf();
const router = useRouter();

const title = ref("");
const category = ref("");
const content = ref("");

const isSubmitting = ref(false); 

const isEnabled = computed(() => {

    const isTitleValid = title.value.trim() !== "";
    const isCategoryValid = category.value.trim() !== "";
    const isContentValid = content.value.trim() !== "";

    return isTitleValid && isCategoryValid && isContentValid
});

async function handleSubmit() {
    isSubmitting.value = true; 
    
    try {
        const response = await api.post("posts/addPost", {
            title: title.value,
            category: category.value,
            content: content.value
        });
    
        if (response.status === 201) {
            notyf.success(response.data.message || "Added successfully");
            router.push({ path: "/" });
        }
    } catch (error) {
        const status = error.response?.status;
        const msg = error.response?.data?.message || "Error adding movie.";
        
        if (status === 409 || status === 400) {
            notyf.error(msg);
        } else {
            notyf.error("Server error. Please contact administrator.");
        }
    } finally {
        isSubmitting.value = false; 
    }
}
</script>


<template>
	
	<div class="container my-5">
	    <div class="row justify-content-center">
	      <div class="col-lg-8">
	        <div class="card shadow-sm border-0">
	          <div class="card-body p-4 p-md-5">
	            
	            <div class="d-flex align-items-center mb-4">
	              <i class="bi bi-plus-circle-fill text-primary fs-2 me-3"></i>
	              <h2 class="fw-bold mb-0">Create New Post</h2>
	            </div>

	            <form @submit.prevent="handleSubmit">
	              <div class="mb-4">
	                <label for="title" class="form-label fw-semibold">Post Title</label>
	                <input 
	                  type="text" 
	                  class="form-control form-control-lg" 
	                  v-model="title"
	                  id="title" 
	                  placeholder="Enter a catchy title..."
	                  required
	                >
	              </div>

	              <div class="row mb-4">
	                <div class="col-md-6">
	                  <label class="form-label fw-semibold">Category</label>
	                  <select v-model="category" class="form-select">
	                    <option selected disabled>Choose category...</option>
	                    <option value="Web Design">Web Design</option>
	                    <option value="Javascript">Javascript</option>
	                    <option value="VueJS">VueJS</option>
	                    <option value="Bootstrap">Bootstrap</option>
	                  </select>
	                </div>
	                <!-- <div class="col-md-6">
	                  <label class="form-label fw-semibold">Publish Date</label>
	                  <input type="date" class="form-control">
	                </div> -->
	              </div>

	             <!--  <div class="mb-4">
	                <label class="form-label fw-semibold">Cover Image</label>
	                <div class="input-group">
	                  <input type="file" class="form-control" id="inputGroupFile01">
	                  <label class="input-group-text" for="inputGroupFile01 px-3">
	                    <i class="bi bi-cloud-arrow-up"></i>
	                  </label>
	                </div>
	                <div class="form-text">Recommended size: 1200x600px</div>
	              </div> -->

	              <div class="mb-4">
	                <label for="content" class="form-label fw-semibold">Content</label>
	                <textarea 
	                  class="form-control" 
	                  v-model="content"
	                  id="content" 
	                  rows="10" 
	                  placeholder="Write your story here..."
	                ></textarea>
	              </div>

	              <div class="d-flex justify-content-end gap-2">
	                <button @click="router.back()" type="button" class="btn btn-outline-secondary px-4">Cancel</button>
	                <button type="submit" class="btn btn-primary px-5" :disabled="!isEnabled || isSubmitting">
	                <span v-if="isSubmitting" class="spinner-border spinner-border-sm me-2"></span>
	                {{ isSubmitting ?' Publishing...' : 'Publish' }}
	            	</button>
	              </div>
	            </form>
	          </div>
	        </div>
	      </div>
	    </div>
  </div>

</template>