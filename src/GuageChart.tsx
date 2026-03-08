import React from 'react';
import { PieChart, Pie, ResponsiveContainer, Sector, useChartWidth, useChartHeight } from 'recharts';

import styles from './GuageChart.module.css';

import type { SectorProps } from 'recharts';

interface ColoredShapeProps extends Pick<
    SectorProps,
    'cx' | 'cy' | 'innerRadius' | 'outerRadius' | 'startAngle' | 'endAngle'
> {
    payload?: {
        color: string;
        [key: string]: unknown;
    };
}

const PIE_SEGMENTS = [
    { value: 1, color: '#10b981' },
    { value: 1, color: '#3b82f6' },
    { value: 1, color: '#f59e0b' },
    { value: 1, color: '#ef4444' },
    { value: 1, color: '#dc2626' },
];

const ANIM_STOP_SEC = 10000


export interface GuageChartProps {
    needleAngle?: number;
}

const Needle = (props: any) => {
    const { needleAngle, needleLengthPercent } = props;
    const width = useChartWidth();
    const height = useChartHeight();

    const [time, setTime] = React.useState(0);
    const startTimeRef = React.useRef(Date.now());

    React.useEffect(() => {
        let frameId: number;
        const tick = () => {
            setTime(Date.now());
            if (Date.now() - startTimeRef.current <= ANIM_STOP_SEC) {
                frameId = requestAnimationFrame(tick);
            }
        };
        frameId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frameId);
    }, []);

    // Defensive check if Recharts hasn't initialized dimensions yet
    if (!width || !height) return null;

    // Based on how Recharts calculates cx="50%" cy="100%"
    const cx = width / 2;
    const cy = height - (height * 0.1);

    const maxRadius = Math.min(width / 2, height);

    const baseLength = cy * (needleLengthPercent / 100);
    const needleBaseRadius = maxRadius * 0.08;

    const elapsedTime = time - startTimeRef.current;

    // Add a gentle oscillation (+/- 1.5 degrees) only if under 10 seconds
    const oscillation = elapsedTime <= ANIM_STOP_SEC ? Math.sin(time / 150) * 1.5 : 0;
    const animatedAngle = needleAngle + oscillation;

    const angleRad = (animatedAngle * Math.PI) / 180;

    const k = .1; // strength

    const needleLength = baseLength * (1 - k * Math.pow(Math.sin(angleRad), 2));

    const needleTipX = cx + needleLength * Math.cos(angleRad);
    const needleTipY = cy - needleLength * Math.sin(angleRad);

    const perpAngleRad = angleRad + Math.PI / 2;

    const basePointX1 = cx + needleBaseRadius * Math.cos(perpAngleRad);
    const basePointY1 = cy - needleBaseRadius * Math.sin(perpAngleRad);
    const basePointX2 = cx - needleBaseRadius * Math.cos(perpAngleRad);
    const basePointY2 = cy + needleBaseRadius * Math.sin(perpAngleRad);

    const arrowHeadLength = needleLength * 0.25;
    const arrowHeadWidth = maxRadius * 0.06;
    const arrowHeadNotchDepth = maxRadius * 0.04;

    const arrowBackX = cx + (needleLength - arrowHeadLength) * Math.cos(angleRad);
    const arrowBackY = cy - (needleLength - arrowHeadLength) * Math.sin(angleRad);

    const arrowWing1X = arrowBackX + arrowHeadWidth * Math.cos(perpAngleRad);
    const arrowWing1Y = arrowBackY - arrowHeadWidth * Math.sin(perpAngleRad);

    const arrowWing2X = arrowBackX - arrowHeadWidth * Math.cos(perpAngleRad);
    const arrowWing2Y = arrowBackY + arrowHeadWidth * Math.sin(perpAngleRad);

    const arrowNotchX = cx + (needleLength - arrowHeadLength + arrowHeadNotchDepth) * Math.cos(angleRad);
    const arrowNotchY = cy - (needleLength - arrowHeadLength + arrowHeadNotchDepth) * Math.sin(angleRad);

    const largeArcFlag = 0;
    const sweepFlag = 0;

    const needlePath = `
    M ${needleTipX},${needleTipY}
    L ${basePointX1},${basePointY1}
    A ${needleBaseRadius},${needleBaseRadius} 0 ${largeArcFlag},${sweepFlag} ${basePointX2},${basePointY2}
    Z
  `;

    return (
        <g>
            <defs>
                <linearGradient id="needleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: '#64748b', stopOpacity: 1 }} />
                    <stop offset="50%" style={{ stopColor: '#475569', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#334155', stopOpacity: 1 }} />
                </linearGradient>
            </defs>

            <path
                d={needlePath}
                fill="#738595"
                style={{ filter: 'drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.4))' }}
            />

            <polygon
                points={`${needleTipX},${needleTipY} ${arrowWing1X},${arrowWing1Y} ${arrowNotchX},${arrowNotchY} ${arrowWing2X},${arrowWing2Y}`}
                fill="#C0C0C0"
                style={{ filter: 'drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.2))' }}
            />
            <circle cx={cx} cy={cy} r={maxRadius * 0.05} fill="#1e293b" />
            <circle cx={cx} cy={cy} r={maxRadius * 0.03} fill="#334155" />
            <circle cx={cx} cy={cy} r={maxRadius * 0.015} fill="#475569" />
        </g>
    );
};

export const GuageChart: React.FC<GuageChartProps> = ({
    needleAngle = 90,
}) => {


    const renderColoredShape = (props: ColoredShapeProps) => {
        const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, payload } = props;
        return (
            <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                startAngle={startAngle}
                endAngle={endAngle}
                fill={payload?.color}
                stroke="none"
            />
        );
    };
    const innerRadius = 160;
    const outerRadius = 180;
    return (
        <div className={styles.container}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                    <Pie
                        data={PIE_SEGMENTS}
                        cx="50%"
                        cy="100%"
                        startAngle={180}
                        endAngle={0}
                        innerRadius={innerRadius + "%"}
                        outerRadius={outerRadius + "%"}
                        dataKey="value"
                        shape={renderColoredShape}
                        isAnimationActive={false}
                    />
                    <Needle needleLengthPercent={innerRadius / 2} needleAngle={needleAngle} />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};
