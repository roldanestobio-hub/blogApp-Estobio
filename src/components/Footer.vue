<template>
  <footer class="bg-dark text-light py-4 mt-5">
    <div class="container">
      <div class="row">
        <!-- About Section -->
        <div class="col-md-4 mb-3">
          <h5>About Us</h5>
          <p class="text-light">
            Building amazing web experiences with Vue.js and Bootstrap.
          </p>
        </div>

        <!-- Quick Links -->
        <div class="col-md-4 mb-3">
          <h5>Quick Links</h5>
          <router-link :to="{name: 'Blog'}" class="nav-link">Feed <i class="bi bi-rss-fill"></i></router-link>
          <router-link :to="{name: 'AddPost'}" class="nav-link">What's on you mind <i class="bi bi-chat-quote-fill"></i></router-link>
        </div>

        <!-- Contact Info -->
        <div class="col-md-4 mb-3">
          <h5>Contact</h5>
          <ul class="list-unstyled text-light">
            <li><i class="bi bi-envelope-at-fill"></i> : roldan@mail.com</li>
            <li><i class="bi bi-phone-vibrate"></i> : 09914269845</li>
            <li><i class="bi bi-geo-alt-fill"></i> : Muntinlupa City</li>
          </ul>
        </div>
      </div>

      <!-- Social Media & Copyright -->
      <hr class="bg-secondary">
      <div class="row">
        <div class="col-md-6 text-center text-md-start">
          <p class="mb-0 text-light">
            &copy; 2026 Roldan Estobio. All rights reserved.
          </p>
        </div>
        <div class="col-md-6 text-center text-md-end">
          <a href="https://www.facebook.com/" target="_blank" class="text-light me-3 social-icon facebook">
            <i class="bi bi-facebook"></i>
          </a>
          <a href="https://x.com/" target="_blank" class="text-light me-3 social-icon twitter">
            <i class="bi bi-twitter"></i>
          </a>
          <a href="https://www.instagram.com/" target="_blank" class="text-light me-3 social-icon instagram">
            <i class="bi bi-instagram"></i>
          </a>
          <a href="https://www.linkedin.com/feed/" target="_blank" class="text-light social-icon linkedin">
            <i class="bi bi-linkedin"></i>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>


<style scoped>
.social-icon {
  transition: color 0.3s ease;
}

.social-icon.facebook:hover {
  color: #1877f2 !important;
}

.social-icon.twitter:hover {
  color: #1da1f2 !important;
}

.social-icon.instagram:hover {
  color: #e4405f !important;
}

.social-icon.linkedin:hover {
  color: #0a66c2 !important;
}

footer a:hover {
  color: #ffffff !important;
}
</style>