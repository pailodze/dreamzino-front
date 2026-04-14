import React, { FC, PropsWithChildren } from 'react'
import { headers, cookies } from 'next/headers';
import { Hero } from '@/shared/components/Hero/Hero';
import Header from './components/Header/Header';
import dynamic from 'next/dynamic';
const SlotsFilters = dynamic(() => import('./components/SlotsFilters/SlotsFilters'));
import { providersService } from '@/shared/services/providers.service';
import { categoriesService } from '@/shared/services/categories.service';
import { userService } from '@/shared/services/user.service';
import { hasUtmParamsFromCookieStore } from '@/shared/utils/utm.utils';

const detectPlatform = (userAgent: string | null): 'DESKTOP_SUPPORT' | 'MOBILE_SUPPORT' => {
  if (!userAgent) return 'DESKTOP_SUPPORT';
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
  return mobileRegex.test(userAgent) ? 'MOBILE_SUPPORT' : 'DESKTOP_SUPPORT';
};

const SlotsLayout: FC<PropsWithChildren<{
  params: Promise<{ locale: string; category: string }>
}>> = async ({ children, params }) => {

  const { category } = await params;
  const headersList = await headers();
  const cookieStore = await cookies();
  const userAgent = headersList.get('user-agent') || headersList.get('real-user-agent');
  const platformSupport = detectPlatform(userAgent);
  const hasUtm = hasUtmParamsFromCookieStore(cookieStore);

  const [categories, user] = await Promise.all([
    categoriesService.getCategories(category),
    userService.getMe(),
  ]);

  // Filter providers by category and platform
  const categorySlugs = [category, ...categories.data.map(c => c.slug)];
  const providers = await providersService.getProviders(categorySlugs, platformSupport, hasUtm);


  return (
    <div className='flex flex-col gap-2 md:gap-[60px] items-center justify-center   w-full'>
      <div className='relative left-1/2 right-1/2 -translate-x-1/2 w-full'>
        <Hero user={user.data} categorySlug={category} />
      </div>
      <div className='max-w-content flex flex-col gap-4 w-full px-4 md:px-5'>
        <div className='flex flex-col gap-2 bg-elevation md:bg-transparent rounded-tl-[16px] rounded-tr-[16px]'>
          <Header />
          <SlotsFilters providers={providers.data} categories={categories.data} />
          {children}
        </div>
      </div>
    </div>
  )
}

export default SlotsLayout;