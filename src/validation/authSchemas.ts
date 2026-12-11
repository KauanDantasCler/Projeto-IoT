import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string({ required_error: 'O e-mail é obrigatório.' })
    .trim()
    .min(1, 'O e-mail é obrigatório.')
    .email('Insira um e-mail válido.'),
  password: z
    .string({ required_error: 'A senha é obrigatória.' })
    .min(6, 'A senha deve conter no mínimo 6 caracteres.'),
});

export const registerSchema = z
  .object({
    name: z
      .string({ required_error: 'O nome é obrigatório.' })
      .trim()
      .min(2, 'O nome deve ter no mínimo 2 caracteres.'),
    email: z
      .string({ required_error: 'O e-mail é obrigatório.' })
      .trim()
      .min(1, 'O e-mail é obrigatório.')
      .email('Insira um e-mail válido.'),
    password: z
      .string({ required_error: 'A senha é obrigatória.' })
      .min(6, 'A senha deve conter no mínimo 6 caracteres.'),
    confirmPassword: z
      .string({ required_error: 'A confirmação de senha é obrigatória.' })
      .min(1, 'A confirmação de senha é obrigatória.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmPassword'],
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  errors?: Record<string, string>;
}

export function validateForm<T>(
  schema: z.ZodType<T>,
  data: unknown
): ValidationResult<T> {
  const result = schema.safeParse(data);

  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  }

  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const fieldName = issue.path[0]?.toString() || 'form';

    if (!errors[fieldName]) {
      errors[fieldName] = issue.message;
    }
  }

  return {
    success: false,
    errors,
  };
}
