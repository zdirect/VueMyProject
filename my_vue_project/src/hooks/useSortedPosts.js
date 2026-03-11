import { ref, watch } from 'vue';

export default function useSortedPosts(posts, selectedSort) {
    const sortedPosts = ref([]);
    watch([posts, selectedSort], ([postsValue, selectedSortValue]) => {
        if (selectedSortValue) {
            const copy = [...(postsValue || [])];
            sortedPosts.value = copy.sort((a, b) => {
                if (selectedSortValue === 'title') {
                    return a.title?.localeCompare(b.title || '') || 0;
                } else if (selectedSortValue === 'body') {
                    return a.body?.localeCompare(b.body || '') || 0;
                }
                return 0;
            });
        } else {
            sortedPosts.value = postsValue || [];
        }
    }, { immediate: true });
    return {
        sortedPosts,
    }
}