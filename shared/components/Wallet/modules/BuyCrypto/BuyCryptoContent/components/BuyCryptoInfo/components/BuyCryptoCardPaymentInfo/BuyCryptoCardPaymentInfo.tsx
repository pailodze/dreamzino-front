import VisaIcon from "@/shared/components/Icons/VisaIcon";
import MastercardIcon from "@/shared/components/Icons/MastercardIcon";
import GoogleIcon from "@/shared/components/Icons/GoogleIcon";
import ApplePayIcon from "@/shared/components/Icons/ApplePayIcon";

const BuyCryptoCardPaymentInfo = () => {
  return (
    <div className="flex justify-center items-center gap-[30px] bg-surface-contrast-light-30 rounded-lg border border-stroke-light p-2.5">
      <VisaIcon />
      <MastercardIcon />
      <GoogleIcon />
      <ApplePayIcon />
    </div>
  );
};

export default BuyCryptoCardPaymentInfo;
