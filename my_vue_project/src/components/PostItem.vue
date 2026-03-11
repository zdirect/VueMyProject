<template>
    <div class="post">
        <h2>{{ post.title }} {{$store.state.likes}}</h2>
        <p>{{ post.body }}</p>
        <div class="post__btns">
            <button class="post__btns--edit" @click="$router.push(`/posts/${post.id}`)">Edit</button>
            <my-button class="post__btns--delete" @click="$emit('delete', post)" text="Delete"></my-button>
        </div>
    </div>
</template>

<script>
    export default {
        props: {
            post: {
                type: Object,
                required: true,
            }
        },
    }
</script>

<style scoped>
    .post {
        background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        border-radius: 12px;
        padding: 24px;
        margin: 16px 0;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        border: 1px solid rgba(0, 0, 0, 0.05);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
    }

    .post::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .post:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    }

    .post:hover::before {
        opacity: 1;
    }

    .post h2 {
        color: #2c3e50;
        font-size: 1.4em;
        font-weight: 600;
        margin-bottom: 12px;
        line-height: 1.4;
        text-transform: capitalize;
    }

    .post p {
        color: #5a6c7d;
        line-height: 1.6;
        margin-bottom: 20px;
        font-size: 0.95em;
    }

    .post__btns {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 12px;
        margin-top: 20px;
    }

    .post__btns--edit {
        padding: 8px 16px;
        border: 2px solid #28a745;
        border-radius: 8px;
        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
        color: white;
        cursor: pointer;
        font-size: 14px;
        font-weight: 500;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .post__btns--edit:hover {
        background: linear-gradient(135deg, #218838 0%, #1e7e34 100%);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(40, 167, 69, 0.3);
    }

    .post__btns--delete {
        background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
        border: 2px solid #dc3545;
        color: white;
        border-radius: 8px;
        padding: 8px 16px;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        transition: all 0.3s ease;
    }

    .post__btns--delete:hover {
        background: linear-gradient(135deg, #c82333 0%, #bd2130 100%);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
    }

    @media (max-width: 768px) {
        .post {
            padding: 20px;
            margin: 12px 0;
        }
        
        .post__btns {
            flex-direction: column;
            gap: 8px;
        }
        
        .post__btns--edit,
        .post__btns--delete {
            width: 100%;
            text-align: center;
        }
    }
</style>

