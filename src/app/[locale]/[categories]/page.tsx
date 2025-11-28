
interface Props {
  params: Promise<{ locale: string; categories: string }>;
}

export default async function CategoriesPage({  params}: Props) {
  const { locale, categories } = await params;
  return (
    <main>
      {/* <h1>Categorías: {params.categories}</h1> */}
    </main>
  );
}
