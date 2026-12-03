import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { SiteProvider } from './context/SiteContext';

// CSS asli tema (GeneratePress + GenerateBlocks + child theme Mobischool)
import './assets/css/splide.css';
import './assets/css/generatepress.css';
import './assets/css/comments.css';
import './assets/css/theme.css';
import './assets/css/generateblocks.css';
import './assets/css/columns.css';
import './assets/css/blog.css';
import './assets/css/offside.css';
import './assets/css/wp-heading.css';
import './assets/css/wp-paragraph.css';
import './assets/css/wp-table.css';
import './assets/css/inline.css';
import './assets/css/agenda.css';
import './assets/css/pages.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <SiteProvider>
        <App />
      </SiteProvider>
    </BrowserRouter>
  </React.StrictMode>
);
