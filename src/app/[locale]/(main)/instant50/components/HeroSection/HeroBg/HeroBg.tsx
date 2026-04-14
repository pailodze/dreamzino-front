import Image from 'next/image';

const HeroBg = () => {
    return (
        <>
            <Image
                src="/images/instant50.png"
                alt=""
                fill
                className="absolute inset-0 z-0 object-cover"
                priority
            />
            <div className="absolute inset-0 z-[1] bg-black/50" />
        </>
    );
};

export default HeroBg;
