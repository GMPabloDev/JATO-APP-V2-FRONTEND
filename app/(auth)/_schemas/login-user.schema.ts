import z from "zod";

export const loginUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(50),
});


export type LoginFormValues = z.infer<typeof loginUserSchema>;