import { redirect } from '@/i18n/navigation';

interface Props {
  params: Promise<{ locale: string }>
}

export default async function ProfilePage({ params }: Props) {
  const { locale } = await params;
  return (
    redirect({ href: "/profile/dashboard", locale })
  );
}
