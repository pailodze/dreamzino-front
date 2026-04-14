import HeroSection from './components/HeroSection/HeroSection';
import EmailVerification from './components/EmailVerification/EmailVerification';
import HowItWorks from './components/HowItWorks/HowItWorks';
import Rules from './components/Rules/Rules';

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
