import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import { FC, ReactNode } from "react";

interface Props {
  children: ReactNode;
  title: string;
  withSignUpSection?: boolean;
}

const Section: FC<Props> = (props) => {
  return (
    <section className="flex flex-col items-center gap-6 lg:gap-8">
      <div className="flex w-full flex-col gap-4 lg:gap-6">
        <Heading tag={'h2'} type={HeadingTypeEnum.HeadlineOneBold}>{props.title}</Heading>
        {props.children}
      </div>
    </section>
  );
};

export default Section;
