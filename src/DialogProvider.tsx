import {defineComponent, Fragment, h, provide, type Reactive, ref} from 'vue'
import {ProviderKey} from './useDialog'
import type {DialogInstance} from './DialogInstance'

export default defineComponent({
    name: 'DialogProvider',
    setup(_, {slots}) {
        const instanceList = ref<Set<Reactive<DialogInstance>>>(new Set())

        provide(ProviderKey, {instanceList})

        return () => {
            const children = [
                slots.default?.(),
                ...Array.from(instanceList.value).filter(e => e.visible === true && e.lazy === true).map(instance => instance.render())
            ]

            return h(Fragment, undefined, children)
        }
    }
})