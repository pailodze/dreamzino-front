const HeroBg = () => {
    return (
        <>
            <div
                className="absolute top-0 left-0 right-0 bottom-0 z-0"
                style={{
                    background: 'linear-gradient(155deg, #001f0f 0%, #003d1a 30%, #005c28 60%, #007a38 100%)',
                }}
            />
            <div
                className="absolute top-0 left-0 right-0 bottom-0 z-[1]"
                style={{
                    background: 'radial-gradient(ellipse at 50% 30%, rgba(14, 204, 104, 0.12) 0%, transparent 60%)',
                }}
            />
        </>
    );
};

export default HeroBg;
