<template>
    <form @submit.prevent>
        <h4>Create post</h4>
        <my-input v-model="post.title" type="text" placeholder="Enter post title"></my-input>
        <textarea v-model="post.body" type="text" placeholder="Enter post content" class="post-form__textarea"></textarea>
        <my-button @click="createPost" text="Add post"></my-button>
    </form>
</template>

<script>
    export default {
        data() {
            return {
                post: {
                    title: '',
                    body: '',
                }
            }
        },
        methods: {
            createPost() {
                this.post.id = Date.now();
                this.$emit('create', this.post);
                this.post = {
                    title: '',
                    body: '',
                }
            }
        }
    }
</script>

<style scoped>
    form {
        margin: 0;
        padding: 0;
        border: none;
        border-radius: 0;
        background: transparent;
        max-width: 100%;
    }
    
    h4 {
        margin-bottom: 24px;
        color: #2c3e50;
        font-size: 24px;
        font-weight: 600;
        text-align: center;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
    
    .post-form__textarea {
        width: 100%;
        min-height: 120px;
        padding: 16px;
        border: 2px solid #e1e8ed;
        border-radius: 12px;
        resize: vertical;
        background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
        font-family: inherit;
        font-size: 14px;
        line-height: 1.5;
        transition: all 0.3s ease;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        margin-bottom: 20px;
    }
    
    .post-form__textarea:focus {
        outline: none;
        border-color: #667eea;
        box-shadow: 0 4px 16px rgba(102, 126, 234, 0.2);
        transform: translateY(-2px);
    }
    
    .post-form__textarea::placeholder {
        color: #8e9aaf;
        font-style: italic;
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
        h4 {
            font-size: 20px;
            margin-bottom: 20px;
        }
        
        .post-form__textarea {
            min-height: 100px;
            padding: 12px;
        }
    }
</style>
