<template>
    <form @submit="addPost">
        <input type="text" placeholder="Enter post title">
        <textarea placeholder="Enter post content"></textarea>
        <button @click="addPost">Add post</button>
    </form>
    <div>
        <div v-for="post in posts" class="post">
            <h2>{{ post.title }}</h2>
            <p>{{ post.content }}</p>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            posts: [
                {
                    title: 'Post title 1',
                    content: 'Post content 1'
                },
                {
                    title: 'Post title 2',
                    content: 'Post content 2'
                },
                {
                    title: 'Post title 3',
                    content: 'Post content 3'
                },
                {
                    title: 'Post title 4',
                    content: 'Post content 4'
                }
            ]
        }
    },
    methods: {
        addPost() {
            const title = this.$refs.title.value;
            const content = this.$refs.content.value;
            this.posts.push({
                title,
                content
            });
            this.$refs.title.value = '';
            this.$refs.content.value = '';
            event.preventDefault();
        }
        
    }
}
</script>



<style scoped>
    * {
        margin: 0;
        padding: 0;
    }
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
    form {
        margin: 20px;
        padding: 20px;
        border: 1px solid #ccc;
        border-radius: 5px;
        background-color: #f5f5f5;
        max-width: 500px;
        margin: 0 auto;
    }
    input, textarea {
        margin-bottom: 10px;
    }
    button {
        margin-bottom: 10px;
    }
    input, textarea {
        padding: 5px;
    }
    button {
        padding: 5px;
    }
    input, textarea {
        width: 100%;
    }
    button {
        width: 100%;
    }
    input, textarea {
        border: 1px solid #ccc;
    }
    button {
        border: 1px solid #ccc;
    }
    input, textarea {
        border-radius: 5px;
    }
    button {
        border-radius: 5px;
    }
    input, textarea {
        background-color: #f5f5f5;
    }
    button {
        background-color: #f5f5f5;
    }
    input, textarea {
        font-size: 16px;
    }
    button {
        font-size: 16px;
    }
    input, textarea {
        font-family: 'Arial', sans-serif;
        color: #333;
        border: 1px solid #ccc;
        border-radius: 5px;
        padding: 5px;

    }
    button {
        font-family: 'Arial', sans-serif;
        cursor: pointer;
        background-color: #f5f5f5;
        color: #333;
        transition: background-color 0.3s ease;
    }
    button:hover {
        background-color: #e5e5e5;
    }   
</style>
