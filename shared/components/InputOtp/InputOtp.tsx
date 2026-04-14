"use client";
import { InputOtpProps } from "@heroui/input-otp";
import { InputOtp as HeroUIInputOtp } from "@heroui/input-otp";
import clsx from "clsx";
import { ControlProps } from "@/shared/types/interfaces/control-props.interface";
import { Controller, FieldValues, Path } from "react-hook-form";

type Props<T extends FieldValues> = InputOtpProps & ControlProps<T>;

const InputOtp = <T extends FieldValues>(props: Props<T>) => {
  const commonProps: InputOtpProps = {
    ...props,
    length: props.length,
    variant: props.variant ?? "bordered",
    className: clsx(props?.className),
    disableAnimation: props.disableAnimation,
    classNames: {
      ...props.classNames,
      base: clsx("w-fit", props.classNames?.base),
      segmentWrapper: clsx("gap-3", props.classNames?.segmentWrapper),
      segment: clsx(
        "w-[52px] h-[52px] data-[focus=true]:border-stroke-active rounded-lg bg-surface-contrast-black-50 border-1 border-stroke-light !outline-none !ring-0",
        props.classNames?.segment,
      ),
    },
  };

  if (props.control && props.name) {
    return (
      <Controller
        render={({
          field: { onChange, onBlur, value },
          fieldState: { invalid, error },
        }) => (
          <HeroUIInputOtp
            {...commonProps}
            errorMessage={error?.message}
            isInvalid={invalid}
            onChange={onChange}
            onBlur={onBlur}
            value={value}
          />
        )}
        name={props.name as Path<T>}
        control={props.control}
      />
    );
  }

  return <HeroUIInputOtp {...commonProps} />;
};

export default InputOtp;
