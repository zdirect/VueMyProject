<template>
    <div v-if="posts.length > 0">
        <h3>Lists posts</h3>
        <transition-group name="flip-post-list">
            <post-item 
            v-for="post in posts" 
            :post="post" 
            :key="post.id" 
            @delete="$emit('delete', post)" />
        </transition-group>
    </div> 
    <div v-else>
        <p>No posts available</p>
    </div>
</template>

<script>
    import PostItem from '@/components/PostItem.vue';
    export default {
        components: {
            PostItem
        },
        props: {
            posts: {
                type: Array,
                required: true,
            }
        },
        methods: {
            deletePost(post) {
                this.$emit('delete', post);
            }
        }
    }
</script>

<style scoped>
    .post {
        margin: 20px;
        padding: 20px;
        border: 1px solid #ccc;
    }
    h2 {
        margin-bottom: 10px;
    }
    p {
        margin-bottom: 10px;
    }
    h3 {
        margin-bottom: 20px;
        text-align: center;
    }

    .post-list-move, /* apply transition to moving elements */
    .post-list-enter-active,
    .post-list-leave-active {
    transition: all 0.5s ease;
    }

    .post-list-enter-from,
    .post-list-leave-to {
    opacity: 0;
    transform: translateY(30px);
    }

    /* ensure leaving items are taken out of layout flow so that moving
    animations can be calculated correctly. */
    .post-list-leave-active {
    position: absolute;
    }
    .flip-post-list-move {
        transition: transform 0.5s ease;
    }
</style>
