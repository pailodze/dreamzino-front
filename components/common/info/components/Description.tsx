import React, {FC, ReactNode} from 'react';

interface DescriptionContentProps {
  children: ReactNode
  className?: string;
  isContentInnerHtml?: boolean
}

const Description: FC<DescriptionContentProps> = ({children, className = ''}) => {
  return (
      <div className={`${className}`}>
        <div className="text-text-secondary-text">
          {children}
        </div>
      </div>
  );
};

export default Description;
