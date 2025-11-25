import logo from './logo.svg';
import './App.css';
import ManagementPlatform from './ManagementPlatform'; // 引入你的组件

function App() {
  return (
      <div className="App">
        {/* 直接渲染你的 ManagementPlatform 组件 */}
        <ManagementPlatform/>
      </div>
  );
}

export default App;
