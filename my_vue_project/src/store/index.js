import { createStore } from 'vuex'
import postModule from './postModule'

// export default createStore({
//     state: {
//         likes: 2,
//         isAuthenticated: false
//     },
//     getters: {
//         doubleLikes(state) {
//             return state.likes * 2
//         }
//     },
//     mutations: {
//         increment(state) {
//             state.likes++
//         },
//         decrement(state) {
//             state.likes--
//         }
//     },
//     actions: {
        
//     },
//     modules: {
        
//     }
// })
export default createStore({
    modules: {
        postModule,
    }
})