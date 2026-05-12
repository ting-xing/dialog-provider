// 在 Dialog 内部使用，获取 instance
import {inject} from "vue";
import {DialogInstance} from "./DialogInstance";

export function useDialogInstance() {
    return inject('dialogInstance') as DialogInstance
}