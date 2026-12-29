import React from 'react';
import {COLUMN_TEMPLATE, FONT_MONO, FONT_SANS, ROW_HEIGHT, TABLE_LEFT, TABLE_WIDTH} from '../theme';
import {LabLogo} from './LabLogo';

export type TableRowProps = {
  rank: number;
  lab: string;
  model: string;
  score: number;
  error: number;
  modelRank: number;
  spread: string;
  logo: string;
  color: string;
  y: number;
  opacity: number;
  blur: number;
  active?: boolean;
  z?: number;
  impact?: number;
  barProgress?: number;
};

export const TableRow: React.FC<TableRowProps> = ({
  rank,
  lab,
  model,
  score,
  error,
  modelRank,
  spread,
  logo,
  color,
  y,
  opacity,
  blur,
  active = false,
  z = 0,
  impact = 0,
  barProgress = 1,
}) => {
  // Before landing, the highlighted row floats above the table. On impact it
  // settles down into its final row position.
  const raised = active ? 48 * (1 - impact) : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: TABLE_LEFT,
        top: y,
        width: TABLE_WIDTH,
        height: ROW_HEIGHT,
        display: 'grid',
        gridTemplateColumns: COLUMN_TEMPLATE,
        alignItems: 'center',
        boxSizing: 'border-box',
        background: active ? 'linear-gradient(90deg, rgba(243,255,247,.99), rgba(250,255,251,.99))' : '#fffefd',
        borderTop: '1px solid #e8e6e2',
        borderBottom: '1px solid #e8e6e2',
        borderLeft: active ? '2px solid #35b566' : '1px solid #ece9e5',
        borderRight: active ? '2px solid #35b566' : '1px solid #ece9e5',
        borderRadius: active ? 12 : 0,
        boxShadow: active
          ? `0 ${18 + raised / 3}px 36px rgba(34,78,48,.24), 0 0 ${32 + impact * 42}px rgba(56,193,104,.28)`
          : '0 2px 4px rgba(43,38,31,.025)',
        color: '#3e3b38',
        fontFamily: FONT_SANS,
        transform: `translate3d(0,0,${z + raised}px) rotateX(${active ? -1.4 * (1 - impact) : 0}deg)`,
        transformStyle: 'preserve-3d',
        opacity,
        filter: `blur(${blur}px)`,
        overflow: 'hidden',
      }}
    >
      {active ? (
        <div
          style={{
            position: 'absolute',
            left: 740,
            top: 68,
            width: 250 * barProgress,
            height: 7,
            borderRadius: 99,
            background: 'linear-gradient(90deg, #25c864, #87e99f)',
            boxShadow: '0 0 14px rgba(44,194,94,.38)',
          }}
        />
      ) : null}

      <div
        style={{
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          borderRight: '1px solid #ece9e5',
          fontSize: 25,
          fontWeight: 700,
        }}
      >
        {rank}
      </div>

      <div style={{display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 26}}>
        <LabLogo text={logo} color={color} active={active} />
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: active ? 25 : 23,
              letterSpacing: 0.2,
              color: '#2f2d2a',
            }}
          >
            {lab}
          </div>
          <div style={{fontSize: 18, marginTop: 6, color: '#5e5a55'}}>{model}</div>
        </div>
      </div>

      <div style={{fontSize: active ? 25 : 23, position: 'relative'}}>
        <span style={{fontWeight: active ? 700 : 500}}>{score}</span>
        <span style={{fontSize: 17, color: '#77716a', marginLeft: 12}}>±{error}</span>
        {active ? <span style={{fontSize: 15, marginLeft: 10, color: '#69645e'}}>ⓘ</span> : null}
      </div>

      <div style={{textAlign: 'center', fontSize: 23, fontWeight: 500}}>{modelRank}</div>

      <div style={{textAlign: 'center', fontSize: 21, color: '#58534d'}}>{spread}</div>
    </div>
  );
};
