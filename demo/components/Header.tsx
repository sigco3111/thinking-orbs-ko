import React from 'react';
import type { Theme } from '../hooks/useTheme';
import { ChevronLeftIcon } from './icons';

const linkClass = 'inline-flex items-center justify-center gap-1.5 min-h-9 px-3 rounded-full bg-(--icon-btn-bg) no-underline text-(--icon-btn-fill) text-[13px] leading-4 transition-colors hover:bg-(--icon-btn-hover) focus-visible:outline-2 focus-visible:outline-(--icon-btn-outline) focus-visible:outline-offset-2';

export function Header({
  theme,
  onToggleTheme,
  debug,
  onToggleDebug,
  bigChips,
  onToggleBigChips,
  smallAll,
  onToggleSmallAll,
}: {
  theme: Theme;
  onToggleTheme: () => void;
  debug: boolean;
  onToggleDebug: () => void;
  bigChips: boolean;
  onToggleBigChips: () => void;
  smallAll: boolean;
  onToggleSmallAll: () => void;
}) {
  return (
    <header className="relative w-full text-center flex flex-col items-center pt-18 pb-10 max-sm:pt-16 max-sm:pb-7">
      <a className={`${linkClass} absolute top-4 left-0`} href="https://www.jakubantalik.com" target="_blank" rel="noopener noreferrer">
        <ChevronLeftIcon />
        원작자 사이트
      </a>
      <nav className="absolute top-4 right-0 flex items-center gap-2" aria-label="사이트 메뉴">
        <a className={linkClass} href="https://github.com/Jakubantalik/thinking-orbs" target="_blank" rel="noopener noreferrer" aria-label="GitHub 원본 저장소">
          원본 코드
        </a>
        <button className={`${linkClass} cursor-pointer`} type="button" onClick={onToggleTheme}>
          {theme === 'dark' ? '밝게 보기' : '어둡게 보기'}
        </button>
      </nav>
      {import.meta.env.DEV && (
        <div className="flex gap-2 mb-4 flex-wrap justify-center" role="group" aria-label="개발 환경 미리보기">
          <button className={linkClass} type="button" onClick={onToggleDebug} aria-pressed={debug}>배경 전환</button>
          <button className={linkClass} type="button" onClick={onToggleBigChips} aria-pressed={bigChips}>큰 표시</button>
          <button className={linkClass} type="button" onClick={onToggleSmallAll} aria-pressed={smallAll}>작은 표시</button>
        </div>
      )}
      <img className="size-20 mb-4" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="80" height="80" />
      <h1 className="text-[26px] font-semibold leading-9 text-(--title-color)">Thinking Orbs</h1>
      <p className="mt-1 text-sm leading-6 text-(--text-muted) break-keep">AI 상태를 보여 주는 점 애니메이션 9종</p>
      <a className="mt-3 text-sm text-(--footer-name) underline underline-offset-4 hover:text-(--footer-name-hover)" href="#playground">애니메이션 직접 체험하기</a>
    </header>
  );
}
