import Activities from "@/features/activities/components/Activities";
import { activitiesService } from "@/lib/services/activities";

export default async function ActivitiesPage() {
  const [storeItems, missions, promos, infoCards, faqItems, balance] =
    await Promise.all([
      activitiesService.getStoreItems(),
      activitiesService.getMissions(),
      activitiesService.getPromos(),
      activitiesService.getInfoCards(),
      activitiesService.getFaqItems(),
      activitiesService.getBalance(),
    ]);

  return (
    <Activities
      balance={balance}
      storeItems={storeItems}
      missions={missions}
      promos={promos}
      infoCards={infoCards}
      faqItems={faqItems}
    />
  );
}
