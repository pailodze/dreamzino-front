import HeroSection from '@/features/instant50/components/hero-section/HeroSection';
import EmailVerification from '@/features/instant50/components/EmailVerification';
import HowItWorks from '@/features/instant50/components/HowItWorks';
import Rules from '@/features/instant50/components/Rules';

const Instant50Page = () => {
    return (
        <div className="flex items-center justify-center px-4 md:px-8 lg:px-16 md:pt-[36px]">
            <div className="max-w-content flex flex-col w-full gap-6 pb-16">
                <HeroSection />
                <EmailVerification />
                <HowItWorks />
                <Rules />
            </div>
        </div>
    );
};

export default Instant50Page;
