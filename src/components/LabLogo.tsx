import React from 'react';
import {FONT_SANS} from '../theme';

type LabLogoProps = {
  text: string;
  color: string;
  active?: boolean;
};

/** Text-only lab marks: no external logo assets are required. */
export const LabLogo: React.FC<LabLogoProps> = ({text, color, active = false}) => {
  return (
    <div
      style={{
        width: 34,
        height: 34,
        display: 'grid',
        placeItems: 'center',
        color: active ? '#0b55ff' : color,
        fontFamily: FONT_SANS,
        fontSize: text.length > 1 ? 13 : 22,
        fontWeight: 900,
        letterSpacing: -1,
        flex: '0 0 auto',
      }}
    >
      {text}
    </div>
  );
};
