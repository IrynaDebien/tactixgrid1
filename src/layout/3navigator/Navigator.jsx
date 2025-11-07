import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import Page0 from '../../pages/page0/Page0';
import Page1 from '../../pages/page1/Page1';
import Page2 from '../../pages/page2/Page2';
import Page3 from '../../pages/page3/Page3';
import Page4 from '../../pages/page4/Page4';
import Page5 from '../../pages/page5/Page5';
import Page6 from '../../pages/page6/Page6';
import Page7 from '../../pages/page7/Page7';
import Page8 from '../../pages/page8/Page8';
import Page9 from '../../pages/page9/Page9';
import Page10 from '../../pages/page10/Page10';

function Navigator() {
  return (
    <Routes>
      {/* Открытые маршруты */}
      <Route path="/Page0" element={<Page0 />} />
      <Route path="/Page1" element={<Page1 />} />
      <Route path="/Page2" element={<Page2 />} />
      <Route path="/Page3" element={<Page3 />} />
      <Route path="/Page4" element={<Page4 />} />
      <Route path="/Page5" element={<Page5 />} />
      <Route path="/Page7" element={<Page7 />} />
      <Route path="/Page8" element={<Page8 />} /> {/* Вход */}
      <Route path="/Page9" element={<Page9 />} /> {/* Регистрация */}
      
      {/* Закрытые маршруты */}
      <Route path="/Page6" element={
        <PrivateRoute>
          <Page6 />
        </PrivateRoute>
      } />
      <Route path="/Page10" element={
        <PrivateRoute>
          <Page10 />
        </PrivateRoute>
      } />

    </Routes>
  );
}

export default Navigator;
