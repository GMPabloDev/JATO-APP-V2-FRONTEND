import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginAction } from '../_actions/login.action';
import { LoginFormValues, loginUserSchema } from '../_schemas/login-user.schema';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuthStore } from '../_stores/useAuthStore';
import { useRouter } from 'next/navigation';
export function useLogin() {

  const setAccessToken = useAuthStore(state => state.setAccessToken);
  const router = useRouter();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginUserSchema),
    defaultValues: { email: "", password: "" },
  });

  const loginMutation = useMutation({
    mutationFn: loginAction,
    onSuccess: (result) => {
      if (!result.success) {
        toast.error(result.error);
        return;
      }

      setAccessToken(result.accessToken!);
      toast.success("Bienvenido de vuelta");
      router.push("/dashboard");
    },
    onError: (error) => {
      toast.error("Ocurrió un error inesperado");
    }
  });

  const onSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values);
  };

  return {
    form,
    onSubmit,
    isPending: loginMutation.isPending,
  };
}