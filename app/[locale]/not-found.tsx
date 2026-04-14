import ErrorLayout from "@/shared/components/ErrorLayout/ErrorLayout";
import ErrorCard from "@/shared/components/ErrorCard/ErrorCard";
import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";

const NotFoundPage = () => {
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
            <Image
              src="/images/error/error image.webp"
              alt={"Not Found Image"}
              width={200}
              height={200}
              className="mb-2"
            />
            <Typography
              type={TypographyTypeEnum.DisplayOneExtraBold}
              htmlTag={TypographyHtmlTagEnum.h2}
              color="!text-primary"
            >
              404
            </Typography>
          </div>
        }
      />
    </ErrorLayout>
  );
};

export default NotFoundPage;
