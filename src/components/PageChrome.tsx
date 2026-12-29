import React from 'react';
import {BOARD_META} from '../data/models';
import {COLUMN_TEMPLATE, FONT_SANS, FONT_SERIF, TABLE_LEFT, TABLE_WIDTH} from '../theme';

const HeaderCell: React.FC<{
  children: React.ReactNode;
  align?: 'left' | 'center';
}> = ({children, align = 'left'}) => (
  <div
    style={{
      fontFamily: FONT_SANS,
      fontSize: 20,
      fontWeight: 700,
      color: '#47433f',
      textAlign: align,
    }}
  >
    {children}
  </div>
);

type PageChromeProps = {
  opacity: number;
};

/**
 * Browser-like page furniture around the leaderboard: navigation, page title,
 * filters and the table header. It starts almost transparent and fades in
 * after the rank climb has finished.
 */
export const PageChrome: React.FC<PageChromeProps> = ({opacity}) => {
  return (
    <div style={{position: 'absolute', inset: 0, opacity}}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: 72,
          borderBottom: '1px solid #e8e5df',
          display: 'flex',
          alignItems: 'center',
          padding: '0 40px',
          fontFamily: FONT_SANS,
          fontSize: 18,
          color: '#3d3935',
        }}
      >
        <div style={{fontSize: 26, marginRight: 15}}>⌘</div>
        <div style={{marginRight: 320}}>Overview</div>
        <div style={{marginRight: 52}}>Agent</div>
        <div style={{padding: '15px 28px', background: '#efebe5', borderRadius: 10, marginRight: 34}}>Chat⌄</div>
        <div style={{marginRight: 48}}>Code⌄</div>
        <div style={{marginRight: 48}}>Image⌄</div>
        <div>Video⌄</div>
        <div
          style={{
            marginLeft: 'auto',
            background: '#22211f',
            color: 'white',
            padding: '15px 22px',
            borderRadius: 7,
          }}
        >
          Start Voting
        </div>
      </div>

      <div style={{position: 'absolute', left: 46, right: 46, top: 110, height: 212}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{fontFamily: FONT_SERIF, fontSize: 36, color: '#2d2925'}}>Text Arena</div>
          <div
            style={{
              background: '#efebe5',
              borderRadius: 9,
              padding: '10px 20px',
              fontFamily: FONT_SANS,
              fontSize: 18,
            }}
          >
            🏆 Overall
          </div>
        </div>
        <div style={{fontFamily: FONT_SANS, fontSize: 18, color: '#514c47', marginTop: 15}}>
          View overall rankings across various AI models in text-to-text tasks across math, coding, creative writing, and other open-ended domains.
        </div>
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 16,
            color: '#6d6761',
            marginTop: 23,
            wordSpacing: 6,
          }}
        >
          ◴ {BOARD_META.date}　 ☑ {BOARD_META.votes}　 ♙ {BOARD_META.labs}　 ϟ {BOARD_META.autoEval}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 46,
          right: 46,
          top: 315,
          height: 72,
          borderTop: '1px solid #e8e5df',
          display: 'flex',
          alignItems: 'center',
          fontFamily: FONT_SANS,
          fontSize: 17,
        }}
      >
        <span style={{fontSize: 23, margin: '0 15px'}}>⌘</span> Show Filters
        <div style={{marginLeft: 'auto', display: 'flex', gap: 18, alignItems: 'center'}}>
          <span>Models</span>
          <span style={{background: '#efebe5', padding: '10px 20px', borderRadius: 9}}>Labs</span>
          <span>│　⌕　▥</span>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: TABLE_LEFT,
          top: 387,
          width: TABLE_WIDTH,
          height: 86,
          display: 'grid',
          gridTemplateColumns: COLUMN_TEMPLATE,
          alignItems: 'center',
          border: '1px solid #e8e5df',
          borderRadius: '12px 12px 0 0',
          boxSizing: 'border-box',
          background: '#fffefd',
        }}
      >
        <div
          style={{
            height: '100%',
            display: 'grid',
            placeItems: 'center',
            borderRight: '1px solid #e8e5df',
          }}
        >
          <HeaderCell>Lab Rank　↕</HeaderCell>
        </div>
        <div style={{paddingLeft: 32}}>
          <HeaderCell>Lab　↕</HeaderCell>
        </div>
        <HeaderCell>Model Score　ⓘ ↓</HeaderCell>
        <HeaderCell align="center">Model Rank　↕</HeaderCell>
        <HeaderCell align="center">Rank Spread　ⓘ</HeaderCell>
      </div>
    </div>
  );
};
