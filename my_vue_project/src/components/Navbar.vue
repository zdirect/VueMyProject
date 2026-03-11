<template>
    <div class="navbar">
        <nav>
            <router-link to="/" class="nav-link">Home</router-link>
            <router-link to="/posts" class="nav-link">Posts</router-link>
            <router-link to="/about" class="nav-link">About</router-link>
            <router-link to="/posts-with-store" class="nav-link">Posts with Store</router-link>
            <router-link to="/posts-composition-api" class="nav-link">Posts with Composition API</router-link>
            <router-link to="/projects" class="nav-link">Projects from Headless WP</router-link>
        </nav>
    </div>
</template>

<script>
export default {
   
}
</script>

<style scoped>
    .navbar {
        padding: 20px;
        background-color: #f8f9fa;
        border-bottom: 1px solid #dee2e6;
    }
    
    nav {
        display: flex;
        justify-content: center;
        gap: 30px;
    }
    
    .nav-link {
        text-decoration: none;
        color: #495057;
        font-weight: 500;
        padding: 8px 16px;
        border-radius: 4px;
        transition: all 0.3s ease;
    }
    
    .nav-link:hover {
        background-color: #e9ecef;
        color: #212529;
    }
    
    .nav-link.router-link-active {
        background-color: #007bff;
        color: white;
    }
</style>