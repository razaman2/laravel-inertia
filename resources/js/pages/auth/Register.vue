<script lang="jsx">
import { Head, Link, router, usePage } from '@inertiajs/vue3';
import ReactiveView, { access, safeRequest } from '@razaman2/reactive-view';
import { reactive, ref } from 'vue';
import CustomButton from '@gist/CustomButton.vue';
import InputElement from '@/components/InputElement.vue';

const page = usePage();
const pageRef = ref();
const loading = reactive({ status: false });

const submit = (e) => {
    e.preventDefault();

    return safeRequest({
        loading,
        try: () => {
            return new Promise(async (resolve) => {
                router.post('/register', access(pageRef).model.getData(), {
                    onSuccess: () => {
                        access(pageRef).model.replaceData();
                    },
                    onFinish: () => {
                        resolve();
                    },
                });
            });
        },
    });
};

export default {
    setup() {
        return () => {
            return (
                <ReactiveView
                    logging={true}
                    instance={pageRef}
                    onSubmit={submit}
                    class="grid h-full place-content-center p-4"
                    setup={(self) => {
                        const template = () => {
                            return (
                                <div>
                                    <Head title="Register" />

                                    <form class="card w-md bg-gray-700 shadow-sm">
                                        <h2 class="card-title flex justify-center border-b border-b-gray-600 py-4">Signup</h2>

                                        <div class="card-body">
                                            {inputElement('First Name', { path: 'first_name' })}

                                            {inputElement('Last Name', { path: 'last_name' })}

                                            {inputElement('Email', {
                                                path: 'email',
                                                type: 'email',
                                            })}

                                            {inputElement('Password', {
                                                path: 'password',
                                                type: 'password',
                                            })}

                                            {inputElement('Confirm Password', {
                                                path: 'password_confirmation',
                                                type: 'password',
                                                error: 'password',
                                            })}

                                            <div class="card-actions mt-5">
                                                <CustomButton
                                                    label="signup"
                                                    class="btn-primary w-full"
                                                    disabled={loading.status}
                                                    loading={loading.status}
                                                />
                                            </div>

                                            <div class="text-muted-foreground space-x-1 text-center text-sm">
                                                <span>Already have an account?</span>

                                                <Link href="/login" class="underline underline-offset-4">
                                                    Login
                                                </Link>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            );
                        };

                        const inputElement = (label, options) => {
                            return (
                                <InputElement
                                    {...options}
                                    label={label}
                                    error={page.props.errors[options.error ?? options.path]}
                                    data={access(self).model.getData(options.path)}
                                    onUpdate:model={({ after }) => {
                                        access(self).model.setData(options.path, after);
                                    }}
                                />
                            );
                        };

                        return { template, inputElement };
                    }}
                />
            );
        };
    },
};
</script>
