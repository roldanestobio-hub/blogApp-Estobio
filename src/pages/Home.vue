<script setup>
  import Footer from '../components/Footer.vue';
  import { ref, onMounted } from "vue";
  import {Notyf} from "notyf"

  const WEB3FORMS_ACCESS_KEY = "632030ee-135e-46c2-9a49-99df3dcbe05a";

  const email = ref("");
  const message = ref("");

  const isLoading = ref(false);
  const notyf = new Notyf();

  const submit = async() => {

    isLoading.value = true;

  try {

      const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        email: email.value,
        subject: "Hi, Welcome Thank you for being interested!", 
        message: `Thank you for your time and support on this matter. It's much appreciated.`
      }),
    });

    const result = await response.json();

    if (result.success) {
      console.log(result);
      isLoading.value = false;
      notyf.success("Message Success!")

      email.value = ""
    }

    }catch(error){

      console.log(error)

      isLoading.value = false;
      notyf.error("Failed to send a message.")

    }finally {
      isLoading.value = false;
    }
  }
  
</script>

<template>

  <main>
    <header class="py-5 mb-5 bg-dark text-white">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-md-8">
            <h1 class="display-4 fw-bold">The Developer's Log</h1>
            <p class="lead">Sharing my journey through Vue, Bootstrap, and everything in between.</p>
            <router-link :to="{name: 'Blog'}" class="btn btn-light btn-lg px-4 me-md-2 fw-bold">Latest Posts</router-link>
          </div>
          <div class="col-md-4 d-none d-lg-block text-center">
             <i class="bi bi-code-slash" style="font-size: 8rem; opacity: 0.8;"></i>
          </div>
        </div>
      </div>
    </header>

    <div class="container">
      <div class="row">
        <div class="col-lg-8">
          <h2 class="mb-4">Recent Stories</h2>
          
          <div class="card mb-4 shadow-sm border-0 overflow-hidden">
            <div class="row g-0">
              <div class="col-md-4 bg-secondary-subtle d-flex align-items-center justify-content-center">
                <i class="bi bi-journal-code text-secondary" style="font-size: 3rem;"></i>
              </div>
              <div class="col-md-8">
                <div class="card-body">
                  <div class="small text-primary fw-bold mb-1">TUTORIAL</div>
                  <h3 class="card-title h4">Getting Started with Vue 3</h3>
                  <p class="card-text text-muted">Learn how to set up your first project and use Bootstrap components effectively...</p>
                  <div class="d-flex justify-content-between align-items-center">
                    <router-link :to="{name: 'Blog'}" class="btn btn-link p-0 text-decoration-none fw-bold">Read More →</router-link>
                    <span class="text-muted small">5 min read</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          </div>

        <div class="col-lg-4">
          <div class="position-sticky" style="top: 2rem;">
            <div class="card mb-4 border-0 shadow-sm">
              <div class="card-body">
                <h5 class="card-title fw-bold">Categories</h5>
                <div class="d-flex flex-wrap gap-2 mt-3">
                  <span class="badge bg-light text-dark border p-2">Web Design</span>
                  <span class="badge bg-light text-dark border p-2">Vue.js</span>
                  <span class="badge bg-light text-dark border p-2">Bootstrap</span>
                  <span class="badge bg-light text-dark border p-2">JavaScript</span>
                </div>
              </div>
            </div>

            <div class="card bg-dark text-white p-3 border-0 shadow-sm">
              <div class="card-body">
                <h5>Stay Updated</h5>
                <p class="small">Get the latest posts sent to your inbox.</p>
                <div class="input-group mb-2">
                  <input v-model="email" type="email" class="form-control form-control-sm" placeholder="Email address">
                  <button @click="submit" class="btn btn-primary btn-sm">Join</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>

  <Footer />

</template>