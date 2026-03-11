import { ref, watch } from 'vue';

export default function useSortedAndSearchPosts(sortedPosts) {
    const searchQuery = ref('');
    const sortedAndSearchedPosts = ref([]);
    watch([sortedPosts, searchQuery], ([sortedPostsValue, searchQueryValue]) => {
        const query = (searchQueryValue || '').toLowerCase();
        const list = sortedPostsValue || [];
        sortedAndSearchedPosts.value = list.filter(post => {
            const title = post.title?.toLowerCase() || '';
            const body = post.body?.toLowerCase() || '';
            return title.includes(query) || body.includes(query);
        });
    }, { immediate: true });
    return {
        searchQuery,
        sortedAndSearchedPosts,
    }
}