
<template>
    <div class="breadcrumb">
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="/">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">{{ title }}</li>
            </ol>
        </nav>
    </div>
</template>

<script setup>
import { defineProps } from 'vue';

defineProps({
  title: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>

    .breadcrumb {
        margin-bottom: 24px;
    }
    .breadcrumb-item {
        font-size: 14px;
        float: left;
        margin-right: 18px;
        position: relative;
        padding-right: 10px;
    }
    .breadcrumb-item a {
        color: #495057;
    }
    .breadcrumb-item a::after {
        content: '/';
        position: absolute;
        right: 0px;
    }
    .breadcrumb{
        padding: 10px 24px;
        background: rgba(255, 255, 255, 0.9);
        border-radius: 16px;
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
</style>