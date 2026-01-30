
<script setup>
	import { watch, ref, onBeforeMount } from 'vue';
    import { Notyf } from 'notyf';
    import { useRouter } from 'vue-router';
    import { useGlobalStore } from '../stores/global.js';
    import api from '../api.js';

    const email = ref("");
    const password = ref("");
    const username = ref("");
    const confirmPass = ref("");

    
    const isEnabled = ref(false);
    const notyf = new Notyf();
    const router = useRouter();

    const store = useGlobalStore();

    watch([email, password,username, confirmPass], (currentValue) => {
        const allFilled = currentValue.every(input => input !== "");
        const passwordsMatch = password.value === confirmPass.value;
        
        isEnabled.value = allFilled && passwordsMatch;
    });

    async function handleSubmit() {
        try {

            let response = await api.post('users/register', {
                email: email.value,
                username: username.value,
                password: password.value
            });

            if (response.status === 201) {
                notyf.success(response.data.message || "Registration Successful!");
                router.push({ path: '/login' });
            } 
        } catch (e) {
            const message = e.response?.data?.error || "Registration Failed.";
            notyf.error(message);
            console.error(e);
        }
    }

    onBeforeMount(() => {
        if (store.user.email) {
            router.push({ path: '/' });
        }
    });

</script>

<template>
	<div class="container-fluid my-5">
		<div class="row d-flex justify-content-center">
			<div class="col-6 border rounded p-5">
				<h1 class="card-title text-center mb-3">Create Account</h1>
				<form @submit.prevent="handleSubmit">
					<div class="mb-3">
						<label for="email" class="form-label">Email</label>
						<input type="email" v-model="email" class="form-control" placeholder="name@mail.com" required>
					</div>
					<div class="mb-3">
						<label for="username" class="form-label">Username</label>
						<input type="text" v-model="username" class="form-control" placeholder="Enter Username" required>
					</div>
					<div class="mb-3">
						<label for="Password" class="form-label">Password</label>
						<input type="password" v-model="password" class="form-control" placeholder="********" required>
					</div>
					<div class="mb-3">
						<label for="Password" class="form-label">Confirm Password</label>
						<input type="password" v-model="confirmPass" class="form-control" placeholder="********" required>
					</div>
					<div class="d-grid">
						<button type="submit" class="btn btn-success" :disabled="!isEnabled">Register</button>
						<router-link :to="{name: 'Login'}" class="btn btn-link btn-sm">Already have an account ? Login</router-link>
					</div>
				</form>
			</div>
		</div>
	</div>

</template>