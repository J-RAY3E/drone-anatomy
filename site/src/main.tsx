import { createRoot } from 'react-dom/client';
import '@fontsource/roboto-condensed/500.css';
import '@fontsource/roboto-condensed/600.css';
import '@fontsource/roboto-condensed/700.css';
import '@fontsource/asap/400.css';
import '@fontsource/asap/500.css';
import '@fontsource/asap/600.css';
import '@fontsource/asap/700.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles/app.css';
import App from './App';
import './styles/reference-ui.css';
import './styles/theme-itmo.css';

createRoot(document.getElementById('root')!).render(<App />);
