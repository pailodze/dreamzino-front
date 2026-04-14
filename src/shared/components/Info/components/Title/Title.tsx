import React, {FC} from 'react';

interface TitleProps {
  Title: string;
  className?: string;
  isContentInnerHtml?: boolean

}

const Title: FC<TitleProps> = ({Title,className = '', isContentInnerHtml = false}) => {

  return (
      <div className={`${className}`}>
        <div className="text-base font-bold text-text-primary">
          {(isContentInnerHtml ? (
              <span dangerouslySetInnerHTML={{__html: Title}}></span>
          ) : (
              <span>{Title}</span>
              )

          )}
          <span>{Title}</span>
        </div>
      </div>
  );
};

export default Title;
