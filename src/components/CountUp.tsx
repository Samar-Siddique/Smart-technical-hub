import { useEffect, useRef, useState } from "react";

interface CountUpProps {
    value: string;
    duration?: number;
}

interface ParsedValue {
    number: number;
    prefix: string;
    suffix: string;
    decimals: number;
}

const parseValue = (value: string): ParsedValue => {
    const numericMatch = value.match(/[\d,]+\.?\d*/);

    if (!numericMatch) {
        return { number: 0, prefix: "", suffix: value, decimals: 0 };
    }

    const numberStr = numericMatch[0].replace(/,/g, '');
    const number = parseFloat(numberStr);
    const numberIndex = value.indexOf(numericMatch[0]);
    const prefix = value.substring(0, numberIndex);
    const suffix = value.substring(numberIndex + numericMatch[0].length);
    const decimals = numberStr.includes('.') ? numberStr.split('.')[1].length : 0;

    return { number, prefix, suffix, decimals };
};

const CountUp = ({ value, duration = 2.5 }: CountUpProps) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const [animationKey, setAnimationKey] = useState(0);
    const elementRef = useRef<HTMLSpanElement>(null);

    const { number, prefix, suffix, decimals } = parseValue(value);

    // Intersection Observer for scroll detection
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    setAnimationKey(prev => prev + 1);
                    // Stop observing once visible to prevent re-triggering
                    if (elementRef.current) {
                        observer.unobserve(elementRef.current);
                    }
                }
            },
            { threshold: 0.2 }
        );

        if (elementRef.current) {
            observer.observe(elementRef.current);
        }

        return () => {
            if (elementRef.current) {
                observer.unobserve(elementRef.current);
            }
        };
    }, []);

    // Animation effect
    useEffect(() => {
        if (!isVisible) {
            setCount(0);
            return;
        }

        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = (timestamp - startTime) / (duration * 1000);

            if (progress < 1) {
                const currentCount = number * progress;
                setCount(currentCount);
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(number);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [isVisible, number, duration, animationKey]);

    const formatNumber = (num: number) => {
        const fixed = num.toFixed(decimals);

        if (num >= 1000) {
            const parts = fixed.split('.');
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            return parts.join('.');
        }

        return fixed;
    };

    return (
        <span ref={elementRef}>
            {prefix}
            {formatNumber(count)}
            {suffix}
        </span>
    );
};

export default CountUp;
