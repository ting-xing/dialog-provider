import {Component, defineComponent, h, provide} from "vue";
import {ComponentProps, ComponentSlots} from "vue-component-type-helpers";

export class DialogInstance<T extends Component = Component> {

    public visible = false;

    public lazy = true;

    public props: ComponentProps<T> = {} as any;

    public children: ComponentSlots<T> = {} as any;

    public Dialog: T

    constructor(Dialog: T) {
        this.Dialog = Dialog;
    }

    public show() {
        this.visible = true;
        return this;
    }

    public close() {
        this.visible = false;
        return this;
    }

    public setProps(props: ComponentProps<T>) {
        this.props = props;
        return this;
    }


    protected getProps() {
        return {
            modelValue: this.visible,
            "onUpdate:modelValue": (value: boolean) => this.visible = value,
            ...this.props,
        }
    }

    public render() {

        return h(defineComponent({
            setup: () => {
                provide("dialogInstance", this)
                return () => h(this.Dialog, this.getProps(), this.children)
            }
        }));
    }
}