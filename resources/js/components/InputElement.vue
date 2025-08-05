<script lang="jsx">
import ReactiveView, { access, MergeStyles } from '@razaman2/reactive-view';
import { useDebounceFn } from '@vueuse/core';

export default {
    props: {
        label: { type: String },
        type: { type: String, default: 'text' },
        error: { type: String },
        debounce: { type: Number, default: 300 },
        classes: {
            type: Function,
            default: (classes) => classes,
        },
    },
    setup(props, context) {
        return () => {
            return (
                <ReactiveView
                    defaultData=""
                    setup={(self) => {
                        const template = () => {
                            return (
                                <label class="floating-label">
                                    <span class="!bg-gray-700">{props.label}</span>

                                    <input
                                        type={props.type}
                                        placeholder={props.label}
                                        class={props.classes('input w-full border bg-inherit')}
                                        value={access(self).model.getData()}
                                        onInput={useDebounceFn((e) => {
                                            access(self).model.setData(e.target.value);
                                        }, props.debounce)}
                                    />

                                    <em class="text-error">{props.error}</em>
                                </label>
                            );
                        };

                        return { template };
                    }}
                />
            );
        };
    },
};
</script>
