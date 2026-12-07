// 화면마다 맨 위에 놓이는 머리말·제목·설명입니다.

import type { ReactNode } from 'react';

import { Reveal } from '@admin/shared/ui';

type Props = { eyebrow: string; title: ReactNode; lead?: ReactNode; aside?: ReactNode };

/** 화면 첫머리: 넓게 띄운 대문자 머리말, 세리프 제목, 가벼운 설명. 지연을 조금씩 달리해 차례로 떠오릅니다. */
export function PageHero({ eyebrow, title, lead, aside }: Props) {
  return (
    <div className="page-hero">
      <Reveal delay={0.1}>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.25}>
        <h1 className="display">{title}</h1>
      </Reveal>
      {lead ? (
        <Reveal delay={0.4}>
          <p className="lead">{lead}</p>
        </Reveal>
      ) : null}
      {aside ? <Reveal delay={0.55}>{aside}</Reveal> : null}
    </div>
  );
}
