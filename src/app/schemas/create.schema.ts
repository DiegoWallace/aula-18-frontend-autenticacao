import { z } from "zod";

export const createSchema = z.object({
    email: z.email("Email inválido"),
    senha: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
    confSenha: z.string().min(6, "Confirme sua senha")
}).refine((d) => d.senha === d.confSenha, {
    message: "As senhas não coincidem",
    path: ["confSenha"]
});