import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import './styles/global.css';
import './styles/talkmate-poster-theme/talkmate-brand.css';

const rootElement = document.getElementById('root');

if (rootElement === null) {
  // '!' 로 넘기면 왜 깨졌는지 알 수 없다. 메시지를 남겨 두면 HTML 을 고친 사람이 바로 안다.
  throw new Error('index.html 에 <div id="root"> 가 없습니다.');
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
