<script setup>
  import Comment from '../components/Comment.vue';
  import { useGlobalStore } from '../stores/global';
  import { useRoute } from 'vue-router';
  import { ref, onMounted } from 'vue';
  import { Notyf } from 'notyf';
  import api from '../api.js';

  const route = useRoute();
  const notyf = new Notyf();
  const { user } = useGlobalStore();

  const title = ref("");
  const category = ref("");
  const content = ref("");
  const authorUser = ref("");
  const date = ref("")
  const comments = ref([]);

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

  const fetchPost = async () => {

    try {

      let id = route.params.id;

      let { data } = await api.get(`/posts/postDetails/${id}`);
      console.log(data);
      title.value = data.title;
      category.value = data.category;
      content.value = data.content;
      authorUser.value = data.author.username;
      date.value = data.createdAt;
      comments.value = data.comments;


    }catch(error){
      console.log(error);
      notyf.error("Could not load post details")
    }
  }

const deleteComment = async(id) => {

    if(confirm("Are you sure you want to delete this comment ?")){

        try {

        let postId = route.params.id;

         let url = `/posts/${postId}/userDelete/${id}`;

         if(user?.isAdmin){

          url = `/posts/${postId}/deleteComment/${id}`;

         }

        await api.delete(url);

        notyf.success("Comment deleted!");
        await fetchPost();

      }catch(error){
        console.log(error);
        notyf.error("Something went wrong")
      }
    }
  }


  console.log(comments.value)

  onMounted(fetchPost);

</script>

<template>
  <div class="container my-5">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <router-link class="btn btn-link text-decoration-none p-0 mb-4" :to="{name: 'Blog'}">
          <i class="bi bi-arrow-left me-1"></i> Back to Feed
        </router-link>

        <header class="mb-4">
          <span class="badge bg-primary mb-2">{{category}}</span>
          <h1 class="fw-bolder mb-1">{{title}}</h1>
          <div class="text-muted fst-italic mb-3">
            {{formatDate(date)}}<span class="ms-2 fw-bold text-dark">{{authorUser}}</span>
          </div>
        </header>

        <figure class="mb-4">
          <div class="bg-secondary-subtle rounded d-flex align-items-center justify-content-center" style="height: 200px; width: 100%;">
             <i class="bi bi-image text-secondary" style="font-size: 5rem;"></i>
          </div>
          <figcaption class="text-center small text-muted mt-2">Optional caption for the featured image</figcaption>
        </figure>

        <section class="mb-5 lh-lg">
          <p class="fs-5 mb-4">
           {{content}}
          </p>
        </section>

        <div class="mt-5 pt-4 border-top">
              <Comment v-if="user.email" :postId="route.params.id" @commentAdded="fetchPost" />
            <div v-else class="alert alert-warning py-2 small mt-4">
              Please <router-link to="/login">login</router-link> to leave a comment.
            </div>
          </div>

          <div class="mt-5">
            <h5 class="fw-bold mb-3">Community Thoughts ({{ comments.length }})</h5>
            <div v-if="comments.length === 0" class="alert alert-light border">
              No comments yet. Be the first to share your thoughts!
            </div>

            <ul v-else class="list-group list-group-flush">
              <li v-for="c in comments" :key="c._id" class="list-group-item px-0 py-3">
                <div class="d-flex justify-content-between align-items-start">
                  <div>
                    <p class="mb-1 text-dark">{{ c.comment }}</p>
                    <small class="text-muted italic">Posted by: {{ c.userId?.username || 'Unknown User'}}</small>
                  </div>

                  <button 
                    v-if="user.id === c.userId?._id || user.isAdmin"
                    @click="deleteComment(c._id)" 
                    class="btn btn-sm btn-outline-danger border-0"
                  >
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              </li>
            </ul>
        </div>
      </div>
    </div>
  </div>
</template>