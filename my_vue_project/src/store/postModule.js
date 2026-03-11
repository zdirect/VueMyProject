import axios from 'axios';
export default {
    namespaced: true,
    state: {
        posts: [],
        dialogVisible: false,
        isLoading: false,
        selectedSort: '',
        searchQuery: '',
        page: 1,
        limit: 10,
        totalPages: 0,
        sortOptions: [
            { value: 'title', name: 'Sort by title' },
            { value: 'body', name: 'Sort by body' },
        ],
    },
    getters: {
        sortedPosts(state) {
            const postsCopy = [...state.posts];
            
            if (state.selectedSort === 'title') {
                return postsCopy.sort((post1, post2) => 
                    post1.title?.localeCompare(post2.title || '') || 0
                );
            } else if (state.selectedSort === 'body') {
                return postsCopy.sort((post1, post2) => 
                    post1.body?.localeCompare(post2.body || '') || 0
                );
            } else {
                return postsCopy;
            }
        },
        sortedAndSearchedPosts(state, getters) {
            return getters.sortedPosts.filter(post => 
                post.title?.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                post.body?.toLowerCase().includes(state.searchQuery.toLowerCase())
            );
        }
    },
    mutations: {
        setPosts(state, posts) {
            state.posts = posts
        },
        setDialogVisible(state, visible) {
            state.dialogVisible = visible
        },
        setIsLoading(state, loading) {
            state.isLoading = loading
        },
        setSelectedSort(state, sort) {
            state.selectedSort = sort
        },
        setSearchQuery(state, query) {
            state.searchQuery = query
        },
        setPage(state, page) {
            state.page = page
        },
        setTotalPages(state, totalPages) {
            state.totalPages = totalPages
        },
    },
    actions: {
      async getPosts({ state, commit }) {
            try {
                commit('setIsLoading', true);
                setTimeout(async() => {
                    const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
                        params: {
                            _page: state.page,
                            _limit: state.limit,
                        }
                    });
                    const merged = [...state.posts, ...response.data];
                    const seen = new Set();
                    const unique = [];
                    for (const p of merged) {
                        if (!seen.has(p.id)) {
                            seen.add(p.id);
                            unique.push(p);
                        }
                    }
                    commit('setTotalPages', Math.ceil(response.headers['x-total-count'] / state.limit));
                    commit('setPosts', unique);
                }, 1000);
            } catch (error) {
                console.error('Error fetching posts:', error);
            } finally {
                commit('setIsLoading', false);
            }
        },
        async loadMorePosts({ state, commit }) {
            try {
                if (state.isLoading) return;
                commit('setIsLoading', true);
                state.page++;
                setTimeout(async() => {
                    const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
                        params: {
                            _page: state.page,
                            _limit: state.limit,
                        }
                    });
                    const merged = [...state.posts, ...response.data];
                    const seen = new Set();
                    const unique = [];
                    for (const p of merged) {
                        if (!seen.has(p.id)) {
                            seen.add(p.id);
                            unique.push(p);
                        }
                    }
                    commit('setTotalPages', Math.ceil(response.headers['x-total-count'] / state.limit));
                    commit('setPosts', unique);
                }, 1000);
            } catch (error) {
                console.error('Error fetching posts:', error);
            } finally {
                commit('setIsLoading', false);
            }
        } 
    }
}
