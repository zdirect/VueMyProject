import { ref, onMounted } from 'vue';
import axios from 'axios';

export function usePosts(limit) {
    const posts = ref([]);
    const isLoading = ref(true);
    const totalPages = ref(0);
    const fetchPosts = async() => {
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
                params: {
                    _page: 1,
                    _limit: limit,
                }
            });
            totalPages.value = Math.ceil(response.headers['x-total-count'] / limit);
            posts.value = response.data;
            isLoading.value = false;
        } catch (error) {
            console.error('Error fetching posts:', error);
            isLoading.value = false;
        }
    }

    onMounted(() => {
        fetchPosts();
    })
    return {
        posts,
        isLoading,
        totalPages,
        fetchPosts,
    }
}
