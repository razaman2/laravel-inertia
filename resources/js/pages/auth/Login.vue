<script lang="jsx">
import { Head, Link, router, usePage } from '@inertiajs/vue3';
import ReactiveView, { access, safeRequest } from '@razaman2/reactive-view';
import CustomButton from '@gist/CustomButton.vue';
import InputElement from '@/components/InputElement.vue';
import { reactive, ref } from 'vue';

const page = usePage();
const pageRef = ref();
const loading = reactive({ status: false });

const submit = (e) => {
    e.preventDefault();

    return safeRequest({
        loading,
        try: () => {
            return new Promise((resolve) => {
                router.post('/login', access(pageRef).model.getData(), {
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
    props: {
        status: { type: String },
        canResetPassword: { type: Boolean },
    },
    setup(props) {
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
                                    <Head title="Login" />

                                    <div
                                        class={{
                                            hidden: !props.status,
                                            'mb-4 text-center text-sm font-medium text-green-600': true,
                                        }}
                                    >
                                        {props.status}
                                    </div>

                                    <form class="card w-md bg-gray-700 shadow-sm">
                                        <h2 class="card-title flex justify-center border-b border-b-gray-600 py-4">Login</h2>

                                        <div class="card-body">
                                            <InputElement
                                                label="Email"
                                                error={page.props.errors.email}
                                                data={access(self).model.getData('email')}
                                                onUpdate:model={({ after }) => {
                                                    access(self).model.setData('email', after);
                                                }}
                                            />

                                            <InputElement
                                                label="Password"
                                                type="password"
                                                error={page.props.errors.password}
                                                data={access(self).model.getData('password')}
                                                onUpdate:model={({ after }) => {
                                                    access(self).model.setData('password', after);
                                                }}
                                            />

                                            <div class="input floating-label mt-3 w-full border bg-inherit">
                                                <span class="!bg-gray-700">Remember me</span>

                                                <div class="flex w-full justify-between">
                                                    <input
                                                        type="checkbox"
                                                        class="checkbox border"
                                                        value="remember"
                                                        checked={access(self).model.getData('remember')}
                                                        onInput={(e) => {
                                                            access(self).model.setData(e.target.value, e.target.checked);
                                                        }}
                                                    />

                                                    {access(self).passwordResetLink()}
                                                </div>
                                            </div>

                                            <div class="card-actions mt-5">
                                                <CustomButton
                                                    label="login"
                                                    class="btn-primary w-full"
                                                    disabled={loading.status}
                                                    loading={loading.status}
                                                />
                                            </div>

                                            <div class="text-muted-foreground space-x-1 text-center text-sm">
                                                <span>Don't have an account?</span>

                                                <Link href="/register" class="underline underline-offset-4">
                                                    Signup
                                                </Link>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            );
                        };

                        const passwordResetLink = () => {
                            if (props.canResetPassword) {
                                const email = access(self).model.getData('email');

                                return (
                                    <div
                                        class="text-muted-foreground cursor-pointer text-sm underline underline-offset-4"
                                        onClick={() => {
                                            router.get(`/forgot-password${email ? `?email=${email}` : ''}`);
                                        }}
                                    >
                                        Forgot password?
                                    </div>
                                );
                            }
                        };

                        return { template, passwordResetLink };
                    }}
                />
            );
        };
    },
};
</script>
