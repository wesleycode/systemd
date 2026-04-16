import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { Provider } from './components/ui/provider.tsx'

import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isSameOrAfter);
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);
dayjs.extend(isBetween);
dayjs.tz.setDefault('America/Sao_Paulo');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider forcedTheme='light'>
      <App />
    </Provider>
  </StrictMode>,
)
