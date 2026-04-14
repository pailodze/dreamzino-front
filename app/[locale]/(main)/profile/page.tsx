import { redirect } from '@/i18n/navigation';
import { PROFILE_ROUTES } from '@/config';

interface Props {
  params: Promise<{ locale: string }>
}

export default async function ProfilePage({ params }: Props) {
  const { locale } = await params;
  return (
    redirect({ href: PROFILE_ROUTES.Dashboard, locale })
  );
}
