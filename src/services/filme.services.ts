import { Filme, CreateFilmeDTO, UpdateFilmeDTO } from "@/tipos/filme";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// GET - Buscar todos os filmes
export async function getFilmes(cookieHeader?: string): Promise<Filme[]> {

    const response = await fetch(`${API_URL}/filmes`, {
        headers: {
            cookie: cookieHeader ?? "",
        },
    });

    if (!response.ok) {
        const erro = await response.text();

        console.error("Status da busca de filmes:", response.status);
        console.error("Erro retornado pelo backend:", erro);

        throw new Error(`Erro ao buscar filmes: ${response.status}`);
    }

    return response.json();
}

// GET - Buscar filme por ID
export async function getFilme(id: string, cookieHeader?: string): Promise<Filme> {

    const response = await fetch(`${API_URL}/filmes/${id}`, {
        headers: {
            cookie: cookieHeader ?? "",
        },
    });

    if (!response.ok) {
        const erro = await response.text();

        console.error("Status da busca do filme:", response.status);
        console.error("Erro retornado pelo backend:", erro);

        throw new Error(`Erro ao buscar filme: ${response.status}`);
    }

    return response.json();
}

// POST - Criar filme
export async function createFilmes(filme: CreateFilmeDTO): Promise<void> {

    const response = await fetch(`${API_URL}/filmes`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(filme),
    });

    if (!response.ok) {
        const erro = await response.text();
        console.error("Erro ao criar filme:", erro);

        throw new Error("Erro ao criar filme");
    }
}

// PUT - Atualizar filme
export async function updateFilme(id: number, filme: UpdateFilmeDTO): Promise<void> {

    const response = await fetch(`${API_URL}/filmes/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(filme),
    });

    if (!response.ok) {
        const erro = await response.text();
        console.error("Erro ao atualizar filme:", erro);

        throw new Error("Erro ao atualizar filme");
    }
}

// DELETE - Excluir filme
export async function deleteFilme(id: number): Promise<void> {

    const response = await fetch(`${API_URL}/filmes/${id}`, {
        method: "DELETE",
        credentials: "include",
    });

    if (!response.ok) {
        const erro = await response.text();
        console.error("Erro ao excluir filme:", erro);

        throw new Error("Erro ao excluir filme");
    }
}