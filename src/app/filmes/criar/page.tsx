import FilmeForm from "@/componentes/FilmeForm/FilmeForm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";


export default async function CriarFilmePage() {

  //Buscar Token, caso não tenha retornar para página de Login. Aula-18

  return (
    <>
      <FilmeForm />
    </>
  );
}