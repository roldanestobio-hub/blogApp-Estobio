import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'notyf/notyf.min.css';

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'

import Home from './pages/Home.vue';
import Login from './pages/Login.vue';
import Register from './pages/Register.vue';
import Logout from './pages/Logout.vue';
import AddPost from './pages/AddPost.vue';
import BlogFeed from './pages/BlogFeed.vue';
import ViewPost from './pages/ViewPost.vue';
import EditPost from './pages/EditPost.vue';

import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
	history: createWebHistory(),
	routes: [

		{
			path: '/',
			name: 'Home',
			component: Home
		},
		{
			path: '/login',
			name: 'Login',
			component: Login
		},
		{
			path: '/register',
			name: 'Register',
			component: Register
		},
		{
			path: '/logout',
			name: 'Logout',
			component: Logout
		},
		{
			path: '/addPost',
			name: 'AddPost',
			component: AddPost,
			meta: {requiresAuth: true}
		},
		{
			path: '/feed',
			name: 'Blog',
			component: BlogFeed,
			meta: {requiresAuth: true}
		},
		{
			path: '/viewPost/:id',
			name: 'ViewPost',
			component: ViewPost,
			meta: {requiresAuth: true}
		},
		{
			path: '/editPost/:id',
			name: 'EditPost',
			component: EditPost,
			meta: {requiresAuth: true}
		}
	]
});

router.beforeEach((to, from, next) => {

    const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
    
    const token = localStorage.getItem('token'); 

    if (requiresAuth && !token) {
        next({ name: 'Login' });
    } else {
        next();
    }
});

const app = createApp(App);

app.use(createPinia());

app.use(router);

app.mount('#app');
