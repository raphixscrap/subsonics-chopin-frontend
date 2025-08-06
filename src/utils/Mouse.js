import { ref, onMounted, onUnmounted } from 'vue';

export default function useMouse() {
    const position = ref({
        x: 0,
        y: 0,
        isDown: false,
    });

    function updateMousePosition(event) {
        position.value.x = event.clientX;
        position.value.y = event.clientY;
    }

    function setMouseDown() {
        position.value.isDown = true;
    }

    function setMouseUp() {
        position.value.isDown = false;
    }

    onMounted(() => {
        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mousedown', setMouseDown);
        window.addEventListener('mouseup', setMouseUp);
    });

    onUnmounted(() => {
        window.removeEventListener('mousemove', updateMousePosition);
        window.removeEventListener('mousedown', setMouseDown);
        window.removeEventListener('mouseup', setMouseUp);
    });

    return position;
};