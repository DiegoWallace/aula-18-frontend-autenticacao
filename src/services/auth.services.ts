import { LoginDTO, LoginResponse, CreateDTO } from "@/tipos/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function login(dados: LoginDTO): Promise<LoginResponse> {
    console.log("DADOS RECEBIDOS:", dados);

    const corpo = {
        email: dados.email,
        senha: dados.senha
    };

    console.log("JSON ENVIADO:", JSON.stringify(corpo));

    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(corpo)
    });

    if (!response.ok) {
        const erro = await response.text();
        console.error("Erro verdadeiro do login:", erro);
        throw new Error(erro);
    }

    return response.json();
}

export async function create(dados: CreateDTO): Promise<void> {
    const response = await fetch(`${API_URL}/auth/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });

    if (!response.ok) {
        const erro = await response.text();
        console.error("Erro retornado pelo backend:", erro);
        throw new Error(erro);
    }
}

export async function logout(): Promise<void> {
    const response = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Erro ao sair");
    }
}