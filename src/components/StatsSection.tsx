import CountUp from "./CountUp";

interface Stat {
    value: string;
    label: string;
    description: string;
}

interface StatsSectionProps {
    stats: Stat[];
}

const StatsSection = ({ stats }: StatsSectionProps) => {
    return (
        <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-500" />
                                <div className="relative bg-background border border-border rounded-lg p-6">
                                    <div className="text-4xl lg:text-5xl font-bold mb-2 text-primary">
                                        <CountUp value={stat.value} />
                                    </div>
                                    <div title={stat.label} className="text-lg font-semibold mb-1">
                                        {stat.label}
                                    </div>
                                    <div title={stat.description} className="text-sm text-muted-foreground truncate line-clamp-1">
                                        {stat.description}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
