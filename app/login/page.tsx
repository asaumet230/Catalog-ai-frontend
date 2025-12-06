import { 
  AuthLayout, 
  LoginForm, 
  SocialLogin, 
  Divider } from '@/app/components';

export default function LoginPage() {
  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to your CatalogAI account">
      <SocialLogin />
      <Divider />
      <LoginForm />
    </AuthLayout>
  );
}
