<template>
    <div class="dialog" v-if="show" @click.stop="closeDialog">
        <div @click.stop class="dialog__content">
            <slot></slot>
        </div>
    </div>
</template>

<script>
    import toggleMixin from '@/mixins/toggleMixin';
    
    export default {
        name: 'MyDialog',       
        mixins: [toggleMixin],
    }
</script>

<style scoped>
    .dialog {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.6);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        backdrop-filter: blur(4px);
        animation: fadeIn 0.3s ease;
        padding: 20px;
        box-sizing: border-box;
    }

    .dialog__content {
        background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        padding: 32px;
        border-radius: 16px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.2);
        max-width: min(500px, 90vw);
        max-height: min(600px, 90vh);
        width: 100%;
        overflow-y: auto;
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        animation: slideUp 0.3s ease;
        margin: 0;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @keyframes slideUp {
        from {
            transform: translate(-50%, -50%) translateY(30px);
            opacity: 0;
        }
        to {
            transform: translate(-50%, -50%) translateY(0);
            opacity: 1;
        }
    }

    /* Responsive Design */
    @media (max-width: 768px) {
        .dialog__content {
            padding: 24px;
            margin: 20px;
        }
    }

    @media (max-width: 480px) {
        .dialog__content {
            padding: 20px;
            margin: 10px;
        }
    }
</style>
