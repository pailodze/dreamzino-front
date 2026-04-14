import VisaIcon from "@/components/ui/icons/VisaIcon";
import MastercardIcon from "@/components/ui/icons/MastercardIcon";
import GoogleIcon from "@/components/ui/icons/GoogleIcon";
import ApplePayIcon from "@/components/ui/icons/ApplePayIcon";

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
