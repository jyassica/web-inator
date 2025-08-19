import React from 'react';
import './App.css';
import { Descon } from './pages/Descon';
import {WindowPager} from './pages/WindowWorth'
import { Desktop } from './pages/DesktopPage';

/*
App ideas:
  - open "terminal" to a text based adventure
  - desktop pet / a clippy!
  - manipulate a low poly 3d model!
  - scavenger hunt for a key
*/

function App() {
  return (
    <div>
      <Desktop />
      {/* <WindowPager/> */}
    </div>
  );
}

export default App;