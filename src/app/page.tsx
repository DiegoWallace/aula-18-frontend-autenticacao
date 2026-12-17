import FilmeGrid from "@/componentes/FilmesGrid/FilmesGrid";
import { getFilmes } from "@/services/filme.services";
import Link from "next/link";
import styles from '@/app/page.module.css';
import { cookies } from "next/headers";
import { redirect } from "next/navigation";


export default async function Home() {
  
  //Acessar a fabrica de cookies 
  const cookieStore = await cookies();

  //Transformar os cookies no formato adequado para ser enviado por requisições HTTP
  //Será usado pelso serviços GET dos filmes
  const cookieHeader = cookieStore.toString();

  //Com a fabrica de cookes, já podemos verificar se existe token
  const token = cookieStore.get("token");

  if(!token)
  {
    redirect('/login');
  }

  //Passar cookies para getFilmes Aula-18
  const filmes = await getFilmes(cookieHeader);

  return (
    <main className={styles.home}>
      <header className={styles.homeHeader}>
          <div>
              <h1> 🎬 Filmes</h1>
              <p>Todos os seus filmes em um só lugar</p>
          </div>

          <Link href="/filmes/criar" className={styles.btnAdd}>
            + Adicionar Filme
          </Link>
      </header>
      <FilmeGrid filmes={filmes} />
    </main>
  );
}