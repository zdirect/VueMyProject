<template>
    <input type="text" class="input" :value="modelValue" @input="updateModelValue" />
</template>

<script>
    export default {
        name: 'my-input',
        props: {
            modelValue: {
                type: String,
                default: '',
            },
        },
        methods: {
            updateModelValue(event) {
                this.$emit('update:modelValue', event.target.value);
            }
        }
    }
</script>

<style scoped>
    input, textarea {
        margin-bottom: 10px;
    }
    button {
        margin-bottom: 10px;
    }
    input, textarea {
        padding: 5px;
    }
    button {
        padding: 5px;
    }
    input, textarea {
        width: 100%;
    }
    button {
        width: 100%;
    }
    input, textarea {
        border: 1px solid #ccc;
    }
    button {
        border: 1px solid #ccc;
    }
    input, textarea {
        border-radius: 5px;
    }
    button {
        border-radius: 5px;
    }
    input, textarea {
        background-color: #f5f5f5;
    }
    button {
        background-color: #f5f5f5;
    }
    input, textarea {
        font-size: 16px;
    }
    button {
        font-size: 16px;
    }
    input, textarea {
        font-family: 'Arial', sans-serif;
        color: #333;
        border: 1px solid #ccc;
        border-radius: 5px;
        padding: 5px;

    }
</style>