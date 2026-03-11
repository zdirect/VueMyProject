<template>
    <div>
        <my-button @click="$store.commit('increment')" text="Increment"></my-button>
        <my-button @click="$store.commit('decrement')" text="Decrement"></my-button>
    </div>
    <h1>Page posts</h1>
    <div class="search-inp">
        <my-input :model-value="searchQuery" @update:model-value="setSearchQuery" placeholder="Search posts"></my-input>
    </div>
    <div class="app_btns">
        <my-button @click="getPosts" text="Get posts"></my-button>
        <my-button @click="showDialog" text="Add post"></my-button>
        <my-select :model-value="selectedSort" @update:model-value="setSelectedSort" :options="sortOptions"></my-select>
    </div>
    <my-dialog v-model:show="dialogVisible">
        <PostForm @create="createPost"/>
    </my-dialog>
    <div class="post-wrapper" v-if="!isLoading">
        <PostList :posts="sortedAndSearchedPosts" @delete="deletePost"/>
    </div>
    <div class="loading" v-else>
        <p>Loading...</p>
    </div>
    <div v-intersection="loadMorePosts" class="observer"></div>
    <!-- <div class="pagination-wrapper">
        <pagination-page :total-pages="totalPages" :page="page" @change-page="changePage"/>
    </div> -->
</template>

<script>
import PostForm from '@/components/PostForm.vue';
import PostList from '@/components/PostList.vue';
import PaginationPage from '@/components/PaginationPage.vue';
import { mapState, mapActions, mapMutations, mapGetters } from 'vuex';

export default {
    components: {
        PostForm,
        PostList,
        PaginationPage,
    },
    data() {
        return {
            dialogVisible: false,
            
        }
    },
    methods: {
        createPost(post) {
            this.setPosts([...this.posts, post]);
        },
        deletePost(post) {
            this.setPosts(this.posts.filter(p => p.id !== post.id));
        },
        showDialog() {
            this.dialogVisible = true;
        },
        ...mapActions({
            loadMorePosts: 'postModule/loadMorePosts',
            getPosts: 'postModule/getPosts',
        }),
        ...mapMutations({
            setPosts: 'postModule/setPosts',
            setDialogVisible: 'postModule/setDialogVisible',
            setSearchQuery: 'postModule/setSearchQuery',
            setSelectedSort: 'postModule/setSelectedSort',
        }),

    },
    mounted() {
        this.getPosts();
    },
    computed: {
        ...mapGetters({
            sortedAndSearchedPosts: 'postModule/sortedAndSearchedPosts',
            sortedPosts: 'postModule/sortedPosts',
        }),
        ...mapState({
            posts: state => state.postModule.posts,
            dialogVisible: state => state.postModule.dialogVisible,
            isLoading: state => state.postModule.isLoading,
            selectedSort: state => state.postModule.selectedSort,
            searchQuery: state => state.postModule.searchQuery,
            page: state => state.postModule.page,
            limit: state => state.postModule.limit,
            totalPages: state => state.postModule.totalPages,
            sortOptions: state => state.postModule.sortOptions,
        }),
    }    
}
</script>

<style scoped>
    #app {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    }
    
    h1 {
        text-align: center;
        color: #2c3e50;
        font-size: 2.5em;
        font-weight: 700;
        margin-bottom: 40px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
    
    .search-inp {
        margin-bottom: 30px;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
    }
    
    .app_btns {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 24px;
        margin-bottom: 40px;
        flex-wrap: wrap;
        padding: 32px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 20px;
        box-shadow: 0 8px 32px rgba(102, 126, 234, 0.3);
        max-width: 800px;
        margin-left: auto;
        margin-right: auto;
        position: relative;
        overflow: hidden;
    }
    
    .app_btns::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
        pointer-events: none;
    }
    
    .app_btns > * {
        position: relative;
        z-index: 1;
    }
    
    .post-wrapper {
        margin-bottom: 40px;
        border-radius: 16px;
        max-width: 900px;
        margin-left: auto;
        margin-right: auto;
        margin-top: 40px;
        padding: 20px;
        background: rgba(255, 255, 255, 0.7);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .loading {
        text-align: center;
        padding: 60px 20px;
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        border-radius: 16px;
        margin: 40px auto;
        max-width: 400px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
    }
    
    .loading p {
        font-size: 1.2em;
        color: #6c757d;
        margin: 0;
        font-weight: 500;
    }
    
    .pagination-wrapper {
        display: flex;
        justify-content: center;
        margin-top: 40px;
        padding: 20px;
    }
    
    .load-more-btn {
        display: flex;
        justify-content: center;
        margin-top: 40px;
        padding: 20px;
    }
    
    .observer {
        height: 1px;
        margin-top: 40px;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
        #app {
            padding: 0 15px;
        }
        
        h1 {
            font-size: 2em;
            margin-bottom: 30px;
        }
        
        .app_btns {
            flex-direction: column;
            gap: 20px;
            padding: 24px;
            border-radius: 16px;
        }
        
        .post-wrapper {
            padding: 15px;
            margin-top: 30px;
        }
        
        .search-inp {
            margin-bottom: 20px;
        }
    }

    @media (max-width: 480px) {
        h1 {
            font-size: 1.8em;
        }
        
        .app_btns {
            padding: 20px;
            gap: 16px;
        }
        
        .post-wrapper {
            padding: 10px;
        }
    }
</style>
