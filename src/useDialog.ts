import {type Component, inject, onMounted, onUnmounted, reactive, type Reactive, type Ref} from "vue";
import {DialogInstance} from "./DialogInstance";

export const ProviderKey = "DialogProvider"


export function useDialog<T extends Component>(Dialog: T) {

    const injectValue = inject<{ instanceList: Ref<Set<Reactive<DialogInstance>>> }>("DialogProvider");

    if (injectValue === undefined) {
        throw new Error("仅在 DialogProvider 内部可用")
    }

    const {instanceList} = injectValue;


    const instance = reactive(new DialogInstance(Dialog));

    onMounted(()=>instanceList.value.add(instance));
    onUnmounted(()=>instanceList.value.delete(instance));

    return {instance};

}