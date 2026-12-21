import React from 'react';

export function Footer() {
  return (
    <footer className="text-[13px] leading-[14px] text-center pt-12 pb-6">
      <span className="text-(--footer-muted)">원작: </span>
      <a className="text-(--footer-name) no-underline transition-colors duration-150 hover:text-(--footer-name-hover)" href="https://x.com/jakubantalik" target="_blank" rel="noopener noreferrer">
        Jakub Antalik
      </a>
      <span className="text-(--footer-muted)"> &amp; </span>
      <a className="text-(--footer-name) no-underline transition-colors duration-150 hover:text-(--footer-name-hover)" href="https://x.com/a_brinza" target="_blank" rel="noopener noreferrer">
        Alex Brinza
      </a>
      <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 leading-5">
        <a className="text-(--footer-name) hover:underline" href="./simple.html">9종 한눈에 보기</a>
        <a className="text-(--footer-name) hover:underline" href="./LICENSE.txt">MIT 라이선스</a>
        <a className="text-(--footer-name) hover:underline" href="./OFL-Noto-Sans-KR.txt">글꼴 라이선스</a>
      </div>
    </footer>
  );
}
