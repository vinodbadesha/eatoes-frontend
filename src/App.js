import logo from './logo.svg';
import './App.css';
import MenuManagement from './pages/MenuManagement';
import OrdersDashboard from './pages/OrdersDashboard';

function App() {
  return (
    <div className="App">
      <MenuManagement />
      <OrdersDashboard />
    </div>
  );
}

export default App;
