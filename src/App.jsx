import React, { useState, useEffect } from 'react';
import Stopwatch from './components/Stopwatch';
import Timer from './components/Timer';

const App = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('stopwatch-timer-data');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    localStorage.setItem('stopwatch-timer-data', JSON.stringify(items));
  }, [items]);

  const addStopwatch = () => {
    const newItem = {
      id: Date.now(),
      type: 'stopwatch',
      name: `Stopwatch ${items.filter(i => i.type === 'stopwatch').length + 1}`,
      initialState: { isRunning: false, accumulatedTime: 0, startTimestamp: null }
    };
    setItems(prev => [...prev, newItem]);
  };

  const addTimer = () => {
    const newItem = {
      id: Date.now(),
      type: 'timer',
      name: `Timer ${items.filter(i => i.type === 'timer').length + 1}`,
      initialState: { isRunning: false, remainingTime: 0, targetEndTimestamp: null }
    };
    setItems(prev => [...prev, newItem]);
  };

  const updateItem = (id, newState) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, ...newState } : item
    ));
  };

  const deleteItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const filteredItems = activeTab === 'all'
    ? items
    : items.filter(i => i.type === activeTab);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
              Chronos Multi-Tool
            </h1>
            <p className="text-slate-400">Persistent stopwatches and countdown timers.</p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={addStopwatch}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20 flex items-center gap-2 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
              </svg>
              Add Stopwatch
            </button>
            <button
              onClick={addTimer}
              className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-purple-900/20 flex items-center gap-2 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
              </svg>
              Add Timer
            </button>
          </div>
        </header>

        <div className="flex justify-center mb-10">
          <div className="bg-slate-800 p-1 rounded-xl flex gap-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-2 rounded-lg transition-all ${activeTab === 'all' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab('stopwatch')}
              className={`px-6 py-2 rounded-lg transition-all ${activeTab === 'stopwatch' ? 'bg-blue-600/20 text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Stopwatches
            </button>
            <button
              onClick={() => setActiveTab('timer')}
              className={`px-6 py-2 rounded-lg transition-all ${activeTab === 'timer' ? 'bg-purple-600/20 text-purple-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Timers
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            item.type === 'stopwatch' ? (
              <Stopwatch
                key={item.id}
                id={item.id}
                name={item.name}
                initialState={item.initialState || item}
                onUpdate={updateItem}
                onDelete={deleteItem}
              />
            ) : (
              <Timer
                key={item.id}
                id={item.id}
                name={item.name}
                initialState={item.initialState || item}
                onUpdate={updateItem}
                onDelete={deleteItem}
              />
            )
          ))}

          {filteredItems.length === 0 && (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-800 rounded-3xl">
              <p className="text-slate-500 text-xl">No tools added yet. Click a button above to get started!</p>
            </div>
          )}
        </div>
      </div>

      <footer className="mt-20 text-center text-slate-600 text-sm">
        Chronos Multi-Tool &copy; {new Date().getFullYear()} • Data is saved locally in your browser.
      </footer>
    </div>
  );
};

export default App;
