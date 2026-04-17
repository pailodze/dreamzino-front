import Activities from "@/features/activities/components/Activities";
import { activitiesService } from "@/lib/services/activities";
import { ActivitiesTabEnum } from "@/types/activities-tab";

export default async function MissionsTabPage() {
  const [storeItems, missions, infoCards, faqItems, balance] =
    await Promise.all([
      activitiesService.getStoreItems(),
      activitiesService.getMissions(),
      activitiesService.getInfoCards(),
      activitiesService.getFaqItems(),
      activitiesService.getBalance(),
    ]);

  return (
    <Activities
      balance={balance}
      storeItems={storeItems}
      missions={missions}
      infoCards={infoCards}
      faqItems={faqItems}
      defaultTab={ActivitiesTabEnum.Missions}
    />
  );
}
