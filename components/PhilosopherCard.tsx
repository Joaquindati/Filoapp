export default function PhilosopherCard({
    id,
    name,
    description,
    shape = 'circle'
}: {
    id: string;
    name: string;
    description: string;
    shape?: 'circle' | 'triangle' | 'rect';
}) {
    const getShape = () => {
        switch (shape) {
            case 'circle':
                return <div className="w-24 h-24 rounded-full bg-mediterranean-blue/20 flex items-center justify-center border-2 border-mediterranean-blue"><div className="w-16 h-16 rounded-full bg-mediterranean-blue" /></div>;
            case 'triangle':
                return (
                    <div className="w-24 h-24 flex items-center justify-center relative">
                        <div className="w-0 h-0 border-l-[40px] border-l-transparent border-t-[70px] border-t-terracotta border-r-[40px] border-r-transparent animate-pulse" />
                    </div>
                );
            case 'rect':
                return <div className="w-24 h-24 bg-sun-yellow/20 flex items-center justify-center border-2 border-sun-yellow transform rotate-45"><div className="w-16 h-16 bg-sun-yellow" /></div>;
            default:
                return <div className="w-24 h-24 bg-gray-200 rounded-lg" />;
        }
    };

    return (
        <div className="group relative p-6 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-mediterranean-blue/30 cursor-pointer">
            <div className="flex flex-col items-center space-y-4">
                <div className="transform group-hover:scale-110 transition-transform duration-300">
                    {getShape()}
                </div>
                <div className="text-center">
                    <h3 className="text-xl font-serif font-bold text-mediterranean-blue">{name}</h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{description}</p>
                </div>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-mediterranean-blue/10 rounded-xl pointer-events-none" />
        </div>
    );
}
