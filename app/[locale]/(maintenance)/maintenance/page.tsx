import {FC} from "react";

const MaintenancePage: FC = () => {
    return (
        <div
            className="min-h-screen h-screen flex flex-col items-center px-4 bg-background">
            <div className='pt-4'>
                <img src="/logo.png" alt="Dreamzino" className="h-[58px] w-auto"/>
            </div>
            <div className='flex items-center justify-center h-full'>
                <div className='flex flex-col gap-2 max-w-[669px] w-full'>
                    <h1 className='font-alexandria font-bold text-[28px] leading-[28px] md:text-[56px] md:leading-[60px] text-white text-center'>The
                        Site is currently Down For Maintenance
                    </h1>
                    <p className='font-montserrat text-[16px] leading-[20px] md:text-[24px] md:leading-[28px] text-white text-center'>
                        Looks Like We Are Preparing Best Gaming Experience For You, Please Check Back Later
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MaintenancePage;
