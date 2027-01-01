import React from 'react';

export interface ShapeGalleryItem {
  id: string;
  label: string;
  renderIcon: () => React.ReactNode;
}

export interface ShapeGallerySection {
  group: string;
  groupAr: string;
  items: ShapeGalleryItem[];
}

const s = '#334155';
const blue = '#0078d7';

const TextBoxIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
    <rect x="3" y="4" width="18" height="16" stroke={s} strokeWidth="1.2" />
    <rect x="2" y="3" width="2.5" height="2.5" fill="#fff" stroke={blue} strokeWidth="1" />
    <rect x="19.5" y="3" width="2.5" height="2.5" fill="#fff" stroke={blue} strokeWidth="1" />
    <rect x="2" y="18.5" width="2.5" height="2.5" fill="#fff" stroke={blue} strokeWidth="1" />
    <rect x="19.5" y="18.5" width="2.5" height="2.5" fill="#fff" stroke={blue} strokeWidth="1" />
    <text x="12" y="15.5" textAnchor="middle" fontSize="11" fontWeight="700" fill={blue}>A</text>
  </svg>
);

const numBadge = (n: string) => () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
    <polygon points="12,2.5 19.5,6.5 21,14.5 16,21 8,21 3,14.5 4.5,6.5" stroke={s} strokeWidth="1.4" />
    <text x="12" y="15" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={s}>{n}</text>
  </svg>
);

const ITEM_TEXTBOX: ShapeGalleryItem = { id: 'textbox', label: 'Text Box', renderIcon: TextBoxIcon };
const ITEM_LINE: ShapeGalleryItem = {
  id: 'line',
  label: 'Line',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <line x1="4" y1="4" x2="20" y2="20" stroke={s} strokeWidth="1.6" />
    </svg>
  ),
};
const ITEM_ARROW_LINE: ShapeGalleryItem = {
  id: 'arrowLine',
  label: 'Line Arrow',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <line x1="4" y1="4" x2="19" y2="19" stroke={s} strokeWidth="1.5" />
      <polyline points="13,19 19,19 19,13" stroke={s} strokeWidth="1.5" fill="none" />
    </svg>
  ),
};
const ITEM_DBL_ARROW_LINE: ShapeGalleryItem = {
  id: 'dblArrowLine',
  label: 'Line Arrow: Double',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <line x1="5" y1="5" x2="19" y2="19" stroke={s} strokeWidth="1.5" />
      <polyline points="5,11 5,5 11,5" stroke={s} strokeWidth="1.4" />
      <polyline points="13,19 19,19 19,13" stroke={s} strokeWidth="1.4" />
    </svg>
  ),
};
const ITEM_RECT: ShapeGalleryItem = {
  id: 'rect',
  label: 'Rectangle',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <rect x="3" y="5" width="18" height="14" stroke={s} strokeWidth="1.5" />
    </svg>
  ),
};
const ITEM_ROUND_RECT: ShapeGalleryItem = {
  id: 'roundRect',
  label: 'Rectangle: Rounded Corners',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="3.5" stroke={s} strokeWidth="1.5" />
    </svg>
  ),
};
const ITEM_OVAL: ShapeGalleryItem = {
  id: 'oval',
  label: 'Oval',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <ellipse cx="12" cy="12" rx="9" ry="6.5" stroke={s} strokeWidth="1.5" />
    </svg>
  ),
};
const ITEM_TRIANGLE: ShapeGalleryItem = {
  id: 'triangle',
  label: 'Triangle',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <polygon points="12,4 21,19 3,19" stroke={s} strokeWidth="1.5" />
    </svg>
  ),
};
const ITEM_ELBOW: ShapeGalleryItem = {
  id: 'elbowConn',
  label: 'Connector: Elbow',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <polyline points="4,5 12,5 12,19 20,19" stroke={s} strokeWidth="1.5" />
    </svg>
  ),
};
const ITEM_ELBOW_ARROW: ShapeGalleryItem = {
  id: 'elbowArrowConn',
  label: 'Connector: Elbow Arrow',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <polyline points="4,5 12,5 12,19 19,19" stroke={s} strokeWidth="1.5" />
      <polyline points="15.5,15.5 19.5,19 15.5,22" stroke={s} strokeWidth="1.4" />
    </svg>
  ),
};
const ITEM_RIGHT_ARROW: ShapeGalleryItem = {
  id: 'rightArrow',
  label: 'Arrow: Right',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <polygon points="3,9 14,9 14,5 21,12 14,19 14,15 3,15" stroke={s} strokeWidth="1.4" />
    </svg>
  ),
};
const ITEM_DOWN_ARROW: ShapeGalleryItem = {
  id: 'downArrow',
  label: 'Arrow: Down',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <polygon points="9,3 15,3 15,14 19,14 12,21 5,14 9,14" stroke={s} strokeWidth="1.4" />
    </svg>
  ),
};
const ITEM_FREEFORM: ShapeGalleryItem = {
  id: 'freeform',
  label: 'Freeform: Shape',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <path d="M5,19 L5,8 Q5,4 9,5 Q12,6 11,9 Q10,12 15,12 L19,12 L19,19 Z" stroke={s} strokeWidth="1.4" />
    </svg>
  ),
};
const ITEM_SCRIBBLE: ShapeGalleryItem = {
  id: 'scribble',
  label: 'Freeform: Scribble',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <path d="M4,10 C6,4 12,4 11,10 C10,15 5,14 7,18 C9,21 15,18 16,13 C17,9 21,14 18,19" stroke={s} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
};
const ITEM_ARC: ShapeGalleryItem = {
  id: 'arc',
  label: 'Arc',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <path d="M4,5 A15,15 0 0,1 19,20" stroke={s} strokeWidth="1.5" />
    </svg>
  ),
};
const ITEM_CURVE: ShapeGalleryItem = {
  id: 'curve',
  label: 'Curve',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <path d="M4,6 C10,2 14,22 20,18" stroke={s} strokeWidth="1.5" />
    </svg>
  ),
};
const ITEM_LEFT_BRACE: ShapeGalleryItem = {
  id: 'leftBrace',
  label: 'Left Brace',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <path d="M15,4 C12,4 12,6 12,9 C12,11 10,12 8,12 C10,12 12,13 12,15 C12,18 12,20 15,20" stroke={s} strokeWidth="1.5" />
    </svg>
  ),
};
const ITEM_RIGHT_BRACE: ShapeGalleryItem = {
  id: 'rightBrace',
  label: 'Right Brace',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <path d="M9,4 C12,4 12,6 12,9 C12,11 14,12 16,12 C14,12 12,13 12,15 C12,18 12,20 9,20" stroke={s} strokeWidth="1.5" />
    </svg>
  ),
};
const ITEM_STAR5: ShapeGalleryItem = {
  id: 'star',
  label: 'Star: 5 Points',
  renderIcon: () => (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <polygon points="12,3 14.8,9 21.2,9.7 16.4,14 17.8,20.4 12,17 6.2,20.4 7.6,14 2.8,9.7 9.2,9" stroke={s} strokeWidth="1.4" />
    </svg>
  ),
};

export const SHAPE_GALLERY_SECTIONS: ShapeGallerySection[] = [
  {
    group: 'Recently Used Shapes',
    groupAr: 'الأشكال المستخدمة مؤخراً',
    items: [
      ITEM_TEXTBOX,
      ITEM_LINE,
      ITEM_ARROW_LINE,
      ITEM_RECT,
      ITEM_OVAL,
      ITEM_ROUND_RECT,
      ITEM_TRIANGLE,
      ITEM_ELBOW,
      ITEM_ELBOW_ARROW,
      ITEM_RIGHT_ARROW,
      ITEM_DOWN_ARROW,
      ITEM_FREEFORM,
      ITEM_SCRIBBLE,
      ITEM_ARC,
      ITEM_CURVE,
      ITEM_LEFT_BRACE,
      ITEM_RIGHT_BRACE,
      ITEM_STAR5,
    ],
  },
  {
    group: 'Lines',
    groupAr: 'خطوط',
    items: [
      ITEM_LINE,
      ITEM_ARROW_LINE,
      ITEM_DBL_ARROW_LINE,
      ITEM_ELBOW,
      ITEM_ELBOW_ARROW,
      {
        id: 'elbowDblArrow',
        label: 'Connector: Elbow Double-Arrow',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polyline points="5,5 12,5 12,19 19,19" stroke={s} strokeWidth="1.4" />
            <polyline points="7.5,2.5 4.5,5 7.5,7.5" stroke={s} strokeWidth="1.3" />
            <polyline points="16.5,16.5 19.5,19 16.5,21.5" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'curvedConn',
        label: 'Connector: Curved',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M5,5 C15,5 9,19 19,19" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'curvedArrow',
        label: 'Connector: Curved Arrow',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M5,5 C15,5 9,19 19,19" stroke={s} strokeWidth="1.5" />
            <polyline points="16,16.5 19.5,19 16,21.5" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'curvedDblArrow',
        label: 'Connector: Curved Double-Arrow',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M5,5 C15,5 9,19 19,19" stroke={s} strokeWidth="1.5" />
            <polyline points="8,2.5 4.5,5 8,7.5" stroke={s} strokeWidth="1.3" />
            <polyline points="16,16.5 19.5,19 16,21.5" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      ITEM_CURVE,
      ITEM_FREEFORM,
      ITEM_SCRIBBLE,
    ],
  },
  {
    group: 'Rectangles',
    groupAr: 'مستطيلات',
    items: [
      ITEM_RECT,
      ITEM_ROUND_RECT,
      {
        id: 'snipSingleRect',
        label: 'Rectangle: Snip Single Corner',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="3,5 17,5 21,9 21,19 3,19" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'snipSameRect',
        label: 'Rectangle: Snip Same Side Corner',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="7,5 17,5 21,9 21,19 3,19 3,9" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'snipDiagRect',
        label: 'Rectangle: Snip Diagonal Corner',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="7,5 21,5 21,15 17,19 3,19 3,9" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'snipRoundRect',
        label: 'Rectangle: Snip and Round Single Corner',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M7,5 L17,5 Q21,5 21,9 L21,19 L3,19 L3,9 Z" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'roundSingleRect',
        label: 'Rectangle: Round Single Corner',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M3,5 L16,5 Q21,5 21,10 L21,19 L3,19 Z" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'roundSameRect',
        label: 'Rectangle: Round Same Side Corner',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M8,5 L16,5 Q21,5 21,10 L21,19 L3,19 L3,10 Q3,5 8,5 Z" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'roundDiagRect',
        label: 'Rectangle: Round Diagonal Corner',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M8,5 L21,5 L21,14 Q21,19 16,19 L3,19 L3,10 Q3,5 8,5 Z" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
    ],
  },
  {
    group: 'Basic Shapes',
    groupAr: 'أشكال أساسية',
    items: [
      ITEM_TEXTBOX,
      ITEM_OVAL,
      ITEM_TRIANGLE,
      {
        id: 'rightTriangle',
        label: 'Right Triangle',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="4,4 20,20 4,20" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'parallelogram',
        label: 'Parallelogram',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="7,6 21,6 17,18 3,18" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'trapezoid',
        label: 'Trapezoid',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="7,6 17,6 21,18 3,18" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'diamond',
        label: 'Diamond',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="12,3 21,12 12,21 3,12" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'pentagon',
        label: 'Pentagon',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="12,3 21,9.5 17.5,20 6.5,20 3,9.5" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'hexagon',
        label: 'Hexagon',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="7,4 17,4 21,12 17,20 7,20 3,12" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      { id: 'heptagon', label: 'Heptagon', renderIcon: numBadge('7') },
      { id: 'octagon', label: 'Octagon', renderIcon: numBadge('8') },
      { id: 'decagon', label: 'Decagon', renderIcon: numBadge('10') },
      { id: 'dodecagon', label: 'Dodecagon', renderIcon: numBadge('12') },
      {
        id: 'pie',
        label: 'Pie',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M12,12 L12,3 A9,9 0 1,1 4.5,17 Z" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'chord',
        label: 'Chord',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M6,6 A9,9 0 1,0 18,18 Z" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'teardrop',
        label: 'Teardrop',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M12,4 C17,9 20,13 18,17 A7,7 0 1,1 6,17 C4,13 7,9 12,4 Z" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'frame',
        label: 'Frame',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <rect x="3" y="4" width="18" height="16" stroke={s} strokeWidth="1.4" />
            <rect x="7" y="8" width="10" height="8" stroke={s} strokeWidth="1.2" />
          </svg>
        ),
      },
      {
        id: 'halfFrame',
        label: 'Half Frame',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="3,4 21,4 17,8 7,8 7,17 3,20" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'lShape',
        label: 'L-Shape',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="4,4 9,4 9,15 20,15 20,20 4,20" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'diagStripe',
        label: 'Diagonal Stripe',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="3,14 14,3 20,3 3,20" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'eqPlus',
        label: 'Cross',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="9,3 15,3 15,9 21,9 21,15 15,15 15,21 9,21 9,15 3,15 3,9 9,9" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'plaque',
        label: 'Plaque',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M7,4 L17,4 A3,3 0 0,0 20,7 L20,17 A3,3 0 0,0 17,20 L7,20 A3,3 0 0,0 4,17 L4,7 A3,3 0 0,0 7,4 Z" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'can',
        label: 'Can / Cylinder',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke={s} strokeWidth="1.4" />
            <path d="M5,6.5 L5,17.5 A7,2.8 0 0,0 19,17.5 L19,6.5" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'cube',
        label: 'Cube',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <rect x="4" y="8" width="12" height="12" stroke={s} strokeWidth="1.4" />
            <polyline points="4,8 8,4 20,4 20,16 16,20" stroke={s} strokeWidth="1.4" />
            <line x1="16" y1="8" x2="20" y2="4" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'bevel',
        label: 'Bevel',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <rect x="3" y="4" width="18" height="16" stroke={s} strokeWidth="1.4" />
            <rect x="7" y="8" width="10" height="8" stroke={s} strokeWidth="1.2" />
            <line x1="3" y1="4" x2="7" y2="8" stroke={s} strokeWidth="1.1" />
            <line x1="21" y1="4" x2="17" y2="8" stroke={s} strokeWidth="1.1" />
            <line x1="3" y1="20" x2="7" y2="16" stroke={s} strokeWidth="1.1" />
            <line x1="21" y1="20" x2="17" y2="16" stroke={s} strokeWidth="1.1" />
          </svg>
        ),
      },
      {
        id: 'donut',
        label: 'Donut',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <circle cx="12" cy="12" r="8.5" stroke={s} strokeWidth="1.4" />
            <circle cx="12" cy="12" r="4" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'noSymbol',
        label: 'No Symbol',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <circle cx="12" cy="12" r="8.5" stroke={s} strokeWidth="1.4" />
            <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'blockArc',
        label: 'Block Arc',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M4,17 A8,8 0 0,1 20,17 L17,17 A5,5 0 0,0 7,17 Z" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'foldedCorner',
        label: 'Folded Corner',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="4,4 20,4 20,15 15,20 4,20" stroke={s} strokeWidth="1.4" />
            <polyline points="15,20 15,15 20,15" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'smiley',
        label: 'Smiley Face',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <circle cx="12" cy="12" r="8.5" stroke={s} strokeWidth="1.4" />
            <circle cx="9.2" cy="9.5" r="1" fill={s} />
            <circle cx="14.8" cy="9.5" r="1" fill={s} />
            <path d="M8.5,14.5 Q12,17.5 15.5,14.5" stroke={s} strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: 'heart',
        label: 'Heart',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M12,20 C7,16 3.5,12.5 3.5,8.5 C3.5,5.8 5.6,4 8,4 C9.8,4 11.2,5 12,6.4 C12.8,5 14.2,4 16,4 C18.4,4 20.5,5.8 20.5,8.5 C20.5,12.5 17,16 12,20 Z" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'lightning',
        label: 'Lightning Bolt',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="10,3 17,3 13,10 19,10 9,21 12,12 6,12" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'sun',
        label: 'Sun',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <circle cx="12" cy="12" r="4.5" stroke={s} strokeWidth="1.4" />
            <path d="M12,3 V5 M12,19 V21 M3,12 H5 M19,12 H21 M5.6,5.6 L7,7 M17,17 L18.4,18.4 M18.4,5.6 L17,7 M7,17 L5.6,18.4" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'moon',
        label: 'Moon',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M16.5,4.5 A8,8 0 1,0 16.5,19.5 A6.2,6.2 0 1,1 16.5,4.5 Z" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'cloud',
        label: 'Cloud',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M7,18 H17.5 A3.5,3.5 0 0,0 18,11.1 A4.8,4.8 0 0,0 8.8,9.4 A3.8,3.8 0 0,0 7,18 Z" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      ITEM_ARC,
      {
        id: 'bracketPair',
        label: 'Bracket Pair',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M8,4 H5 V20 H8 M16,4 H19 V20 H16" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'bracePair',
        label: 'Brace Pair',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M9,4 C7,4 7,6 7,9 C7,11 5.5,12 4.5,12 C5.5,12 7,13 7,15 C7,18 7,20 9,20 M15,4 C17,4 17,6 17,9 C17,11 18.5,12 19.5,12 C18.5,12 17,13 17,15 C17,18 17,20 15,20" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'leftBracket',
        label: 'Left Bracket',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M15,4 H10 V20 H15" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        id: 'rightBracket',
        label: 'Right Bracket',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M9,4 H14 V20 H9" stroke={s} strokeWidth="1.5" />
          </svg>
        ),
      },
      ITEM_LEFT_BRACE,
      ITEM_RIGHT_BRACE,
    ],
  },
  {
    group: 'Block Arrows',
    groupAr: 'أسهم ممتلئة',
    items: [
      ITEM_RIGHT_ARROW,
      {
        id: 'leftArrow',
        label: 'Arrow: Left',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="21,9 10,9 10,5 3,12 10,19 10,15 21,15" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'upArrow',
        label: 'Arrow: Up',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="9,21 15,21 15,10 19,10 12,3 5,10 9,10" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      ITEM_DOWN_ARROW,
      {
        id: 'leftRightArrow',
        label: 'Arrow: Left-Right',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="3,12 8,7 8,10 16,10 16,7 21,12 16,17 16,14 8,14 8,17" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'upDownArrow',
        label: 'Arrow: Up-Down',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="12,3 17,8 14,8 14,16 17,16 12,21 7,16 10,16 10,8 7,8" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'quadArrow',
        label: 'Arrow: Quad',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="12,2 15,5 13.5,5 13.5,10.5 19,10.5 19,9 22,12 19,15 19,13.5 13.5,13.5 13.5,19 15,19 12,22 9,19 10.5,19 10.5,13.5 5,13.5 5,15 2,12 5,9 5,10.5 10.5,10.5 10.5,5 9,5" stroke={s} strokeWidth="1.2" />
          </svg>
        ),
      },
      {
        id: 'leftRightUpArrow',
        label: 'Arrow: Left-Right-Up',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="12,3 16,7 14,7 14,14 18,14 18,12 21,15.5 18,19 18,17 6,17 6,19 3,15.5 6,12 6,14 10,14 10,7 8,7" stroke={s} strokeWidth="1.2" />
          </svg>
        ),
      },
      {
        id: 'bentArrow',
        label: 'Arrow: Bent',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M5,20 V11 Q5,7 9,7 H16 V4 L21,9 L16,14 V11 H10 Q8.5,11 8.5,12.5 V20 Z" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'uTurnArrow',
        label: 'Arrow: U-Turn',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M5,20 V10 A5.5,5.5 0 0,1 16,10 V14 H19 L14.5,19 L10,14 H13 V10 A2.5,2.5 0 0,0 8,10 V20 Z" stroke={s} strokeWidth="1.2" />
          </svg>
        ),
      },
      {
        id: 'leftUpArrow',
        label: 'Arrow: Left-Up',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="15,4 19,8 17,8 17,17 8,17 8,19 4,15 8,11 8,13 13,13 13,8 11,8" stroke={s} strokeWidth="1.2" />
          </svg>
        ),
      },
      {
        id: 'bentUpArrow',
        label: 'Arrow: Bent-Up',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="15,3 20,8 17,8 17,19 4,19 4,15 13,15 13,8 10,8" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'curvedRightArrow',
        label: 'Arrow: Curved Right',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M16,4 A7,7 0 0,0 16,18 V20 L20,16 L16,12 V14 A3.5,3.5 0 0,1 16,7 Z" stroke={s} strokeWidth="1.2" />
          </svg>
        ),
      },
      {
        id: 'curvedLeftArrow',
        label: 'Arrow: Curved Left',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M8,4 A7,7 0 0,1 8,18 V20 L4,16 L8,12 V14 A3.5,3.5 0 0,0 8,7 Z" stroke={s} strokeWidth="1.2" />
          </svg>
        ),
      },
      {
        id: 'stripedArrow',
        label: 'Arrow: Striped Right',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <rect x="3" y="9" width="2" height="6" stroke={s} strokeWidth="1.2" />
            <rect x="6.5" y="9" width="2" height="6" stroke={s} strokeWidth="1.2" />
            <polygon points="10,9 15,9 15,5 21,12 15,19 15,15 10,15" stroke={s} strokeWidth="1.2" />
          </svg>
        ),
      },
      {
        id: 'notchedArrow',
        label: 'Arrow: Notched Right',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="4,8 14,8 14,5 21,12 14,19 14,16 4,16 7.5,12" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'pentagonArrow',
        label: 'Arrow: Pentagon',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="3,6 15,6 21,12 15,18 3,18" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'chevronArrow',
        label: 'Arrow: Chevron',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="3,6 15,6 21,12 15,18 3,18 9,12" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'calloutRightArrow',
        label: 'Callout: Right Arrow',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="3,5 12,5 12,10 16,10 16,7 21,12 16,17 16,14 12,14 12,19 3,19" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'calloutDownArrow',
        label: 'Callout: Down Arrow',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="4,4 20,4 20,13 14,13 14,16 17,16 12,21 7,16 10,16 10,13 4,13" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'circularArrow',
        label: 'Arrow: Circular',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M5,16 A7,7 0 1,1 18,15 H20.5 L16,20 L11.5,15 H14 A4,4 0 1,0 8,16 Z" stroke={s} strokeWidth="1.2" />
          </svg>
        ),
      },
    ],
  },
  {
    group: 'Equation Shapes',
    groupAr: 'أشكال المعادلات',
    items: [
      {
        id: 'eqPlus',
        label: 'Plus',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="10,4 14,4 14,10 20,10 20,14 14,14 14,20 10,20 10,14 4,14 4,10 10,10" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'eqMinus',
        label: 'Minus',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <rect x="4" y="10" width="16" height="4" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'eqMult',
        label: 'Multiply',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="6,4 12,10 18,4 20,6 14,12 20,18 18,20 12,14 6,20 4,18 10,12 4,6" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'eqDiv',
        label: 'Division',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <circle cx="12" cy="6.5" r="1.8" stroke={s} strokeWidth="1.3" />
            <rect x="4" y="10.5" width="16" height="3" stroke={s} strokeWidth="1.3" />
            <circle cx="12" cy="17.5" r="1.8" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'eqEqual',
        label: 'Equal',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <rect x="4" y="7" width="16" height="3.2" stroke={s} strokeWidth="1.3" />
            <rect x="4" y="13.8" width="16" height="3.2" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'eqNotEqual',
        label: 'Not Equal',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <rect x="4" y="7.5" width="16" height="3" stroke={s} strokeWidth="1.3" />
            <rect x="4" y="13.5" width="16" height="3" stroke={s} strokeWidth="1.3" />
            <line x1="7" y1="19" x2="17" y2="5" stroke={s} strokeWidth="2.2" />
          </svg>
        ),
      },
    ],
  },
  {
    group: 'Flowchart',
    groupAr: 'مخطط انسيابي',
    items: [
      ITEM_RECT,
      ITEM_ROUND_RECT,
      {
        id: 'diamond',
        label: 'Flowchart: Decision',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="12,4 21,12 12,20 3,12" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'parallelogram',
        label: 'Flowchart: Data',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="7,6 21,6 17,18 3,18" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'fcPredefined',
        label: 'Flowchart: Predefined Process',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <rect x="3" y="5" width="18" height="14" stroke={s} strokeWidth="1.4" />
            <line x1="7" y1="5" x2="7" y2="19" stroke={s} strokeWidth="1.3" />
            <line x1="17" y1="5" x2="17" y2="19" stroke={s} strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        id: 'fcDocument',
        label: 'Flowchart: Document',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <path d="M4,5 H20 V17 C16,15 12,20 4,18 Z" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'fcTerminator',
        label: 'Flowchart: Terminator',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <rect x="3" y="7" width="18" height="10" rx="5" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
      {
        id: 'hexagon',
        label: 'Flowchart: Preparation',
        renderIcon: () => (
          <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
            <polygon points="7,5 17,5 21,12 17,19 7,19 3,12" stroke={s} strokeWidth="1.4" />
          </svg>
        ),
      },
    ],
  },
];
