<script setup>

  import {onBeforeMount, ref} from "vue";

  import { useGlobalStore } from "../stores/global";


  const {user} = useGlobalStore();
 
  const email = ref("")
 console.log(user)
  onBeforeMount(()=>{ 	
    email.value = localStorage.getItem("email")
  });


</script>

<template>
	
	<nav class="navbar navbar-expand-lg bg-dark-tertiary">
	  <div class="container-fluid">
	    <router-link :to="{name: 'Home'}" class="navbar-brand"><i class="bi bi-code-square" style="color: red;"> Code Spot</i></router-link>
	    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
	      <span class="navbar-toggler-icon"></span>
	    </button>
	    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
	      <div class="navbar-nav ms-auto pe-3 ">
	        <router-link :to="{name: 'Home'}" class="nav-link active" aria-current="page">Home</router-link>
	         <router-link :to="{name: 'Blog'}" class="nav-link active" aria-current="page" v-if="user.email">Feed</router-link>
	        <router-link :to="{name: 'AddPost'}" class="nav-link active" aria-current="page" v-if="user.email">Create Post</router-link>
	   		 <router-link :to="{name: 'Login'}" class="nav-link" v-if="!user.email">Login</router-link>
	        <router-link :to="{name: 'Register'}" class="nav-link" v-if="!user.email">Register</router-link>
	         <router-link :to="{name: 'Logout'}" class="nav-link" v-else>Logout</router-link>
	      </div>
	    </div>
	  </div>
	</nav>

</template>