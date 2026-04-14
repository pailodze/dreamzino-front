"use client";
import ErrorCard from "@/shared/components/ErrorCard/ErrorCard";
import ErrorLayout from "@/shared/components/ErrorLayout/ErrorLayout";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";

const CustomErrorPage = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  return (
    <ErrorLayout>
      <ErrorCard
        title={""}
        shouldDisplayRefreshButton={false}
        description={
          "Looks like this page drifted off into the void. Don’t worry head back to safety on our homepage."
        }
        startContent={
          <div className="flex items-center flex-col flex-shrink-0">
            <Typography
              type={TypographyTypeEnum.DisplayOneExtraBold}
              htmlTag={TypographyHtmlTagEnum.h2}
              color="!text-primary"
            >
              500
            </Typography>
          </div>
        }
      />
      
    </ErrorLayout>
  );
};
export default CustomErrorPage;
