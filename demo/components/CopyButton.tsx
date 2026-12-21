import React, { useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from './icons';

export function CopyButton({ getText }: { getText: () => string }) {
  const [state, setState] = useState<'a' | 'b' | 'error'>('a');
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setState('b');
    } catch {
      setState('error');
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setState('a'), 2000);
  };

  return (
    <button className="copy-btn absolute top-0.5 right-0.5 shrink-0 inline-grid place-items-center size-9 border-none rounded-[10px] bg-transparent cursor-pointer p-0 text-inherit transition-[background-color] duration-150 hover:bg-(--copy-hover) focus-visible:outline-2 focus-visible:outline-[rgba(255,255,255,0.5)] focus-visible:outline-offset-[-2px] focus-visible:rounded-lg [&_svg]:size-4" type="button" data-state={state === 'b' ? 'b' : 'a'} onClick={handleClick} aria-label={state === 'b' ? '복사 완료' : state === 'error' ? '복사 실패, 코드를 직접 선택해 복사하세요' : '코드 복사'}>
      <span className="t-icon" data-icon="a"><CopyIcon /></span>
      <span className="t-icon" data-icon="b"><CheckIcon /></span>
    </button>
  );
}
