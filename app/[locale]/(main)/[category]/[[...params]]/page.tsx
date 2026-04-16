import { redirect } from 'next/navigation';
import SlotsClientPage from '@/features/game/components/SlotsClientPage';
import { categoriesService } from '@/features/game/services/categories';
import { userService } from '@/features/profile/services/user';

interface Props {
  params: Promise<{
    params?: string[];
    category: string;
    locale: string;
  }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const SlotsPage = async ({ params }: Props) => {
  const resolvedParams = await params;
  const urlParams = resolvedParams?.params || [];

  const { category } = resolvedParams;

  if (urlParams.length === 0) {
    redirect(`/${category}/all`);
  }

  const initialProvider = urlParams[0] || '';
  const initialCategory = urlParams[1] || '';

  const [categories, gamesStatus] = await Promise.all([
    categoriesService.getCategories(category),
    userService.getGamesStatus(),
  ]);

  return (
    <SlotsClientPage
      categories={categories.data ?? []}
      parentCategory={category}
      initialProvider={initialProvider}
      initialCategory={initialCategory}
      hasLastPlayedGames={!!(gamesStatus.ok && gamesStatus.data?.hasLastPlayedGames)}
      hasFavoriteGames={!!(gamesStatus.ok && gamesStatus.data?.hasFavoriteGames)}
    />
  );
};

export default SlotsPage;

