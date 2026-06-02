import { redirect } from 'next/navigation';

// A página raiz redireciona para /login (middleware gerencia a sessão)
export default function RootPage() {
  redirect('/login');
}
