import {ref, watch, onBeforeUnmount} from 'vue';

function useIntersectionObserver (callback : IntersectionObserverCallback, options : IntersectionObserverInit) {
    const target = ref<Element | null>(null);
    const observer = ref<IntersectionObserver | null>(null);

    watch(target, (newTarget) => {
        if(!newTarget) return;

        observer.value = new IntersectionObserver(callback, options);
        observer.value.observe(newTarget);
    }, {immediate: true});

    onBeforeUnmount(() => {
       observer.value?.disconnect();
    })

    return target;
};

export default useIntersectionObserver;
