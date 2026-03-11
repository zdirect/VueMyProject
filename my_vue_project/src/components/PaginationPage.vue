<template>
    <div v-for="pageNumber in totalPages" :key="pageNumber" class="page" :class="{'current-page': pageNumber === page}" @click="changePage(pageNumber)">
        {{ pageNumber }}
    </div>
</template>

<script>
export default {
    name: 'PaginationPage',
    props: {
        totalPages: {
            type: Number,
            default: 0,
        },
        page: {
            type: Number,
            default: 1,
        },
    },
    methods: {
        changePage(pageNumber) {
            this.$emit('change-page', pageNumber);
        },
    },
}
</script>

<style scoped>
    .page {
        padding: 5px 10px;
        border: 1px solid #ccc;
        border-radius: 5px;
        margin-right: 5px;
        cursor: pointer;
        margin-bottom: 40px;
    }
    .page:hover {
        background-color: #f5f5f5;
    }
    .current-page {
        border-color: #007bff;
        color: #007bff;
    }
</style>
