<template>
    <select class="select" :value="modelValue" @change="changeOption">
        <option disabled value="">Select an option</option>
        <option v-for="option in options" :key="option.value" :value="option.value">{{ option.name }}</option>
    </select>
</template>

<script>
    export default {
        name: 'my-select',
        props: {
            modelValue: {
                type: String,
            },
            options: {
                type: Array,
                default: () => [],
            },
        },
        methods: {
            changeOption(e) {
                this.$emit('update:modelValue', e.target.value)
            }
        }
    }
</script>

    <style scoped>
    .select {
        margin-bottom: 0;
        padding: 12px 40px 12px 16px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 12px;
        height: 48px;
        font-size: 16px;
        font-weight: 600;
        font-family: inherit;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%);
        color: #2c3e50;
        cursor: pointer;
        transition: all 0.3s ease;
        outline: none;
        appearance: none;
        background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%232c3e50' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
        background-position: right 12px center;
        background-repeat: no-repeat;
        background-size: 16px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        backdrop-filter: blur(10px);
        min-width: 180px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .select:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        background: linear-gradient(135deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.9) 100%);
        border-color: rgba(255, 255, 255, 0.5);
    }

    .select:focus {
        transform: translateY(-2px);
        box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
        border-color: rgba(255, 255, 255, 0.6);
    }

    .select option {
        padding: 12px;
        background-color: #ffffff;
        color: #2c3e50;
        font-weight: 500;
        text-transform: none;
        letter-spacing: normal;
    }

    .select option:hover {
        background-color: #f8f9fa;
    }

    .select option:disabled {
        color: #6c757d;
        font-style: italic;
    }
</style>
