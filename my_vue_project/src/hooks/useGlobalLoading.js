import { ref, computed } from 'vue';

// Shared global network activity counter
const pendingRequests = ref(0);

function start() {
  pendingRequests.value += 1;
}

function end() {
  pendingRequests.value = Math.max(0, pendingRequests.value - 1);
}

export const isLoadingGlobal = computed(() => pendingRequests.value > 0);

// Wrapper around fetch to automatically toggle global loading
export async function apiFetch(input, init) {
  start();
  try {
    const res = await fetch(input, init);
    return res;
  } finally {
    end();
  }
}

// Utility to wrap any async function
export async function withGlobalLoading(fn) {
  start();
  try {
    return await fn();
  } finally {
    end();
  }
}