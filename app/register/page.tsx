import {
  AuthLayout,
  RegisterForm,
  SocialLogin,
  Divider
} from '@/app/components';

export default function RegisterPage() {
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start creating AI-powered catalogs today"
    >
      <SocialLogin />
      <Divider />
      <RegisterForm />
    </AuthLayout>
  );
}
