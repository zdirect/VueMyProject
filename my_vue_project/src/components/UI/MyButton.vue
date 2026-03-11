<template>
    <button class="my-btn">{{ text }}</button>
</template>

<script>
export default {
    name: 'MyButton',
    props: {
        text: {
            type: String,
            required: true,
        }
    }
}
</script>

<style scoped>
    .post__btns {
        display: flex;
        justify-content: flex-end;
        align-items: center;
    }
    .post__btns--edit {
        margin-right: 10px;
    }
    .post__btns--delete {
        color: red;
    }
    .my-btn {
        padding: 12px 24px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 12px;
        cursor: pointer;
        font-size: 16px;
        font-weight: 600;
        height: 48px;
        min-width: 120px;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%);
        color: #2c3e50;
        transition: all 0.3s ease;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    .my-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        background: linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.9) 100%);
        border-color: rgba(255, 255, 255, 0.5);
    }
    
    .my-btn:active {
        transform: translateY(0);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    
    .post__btns--edit {
        background-color: #f5f5f5;
    }
    .post__btns--delete {
        background-color: #fff;
    }
</style>
