import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Activity, Info } from 'lucide-react';

const services = [
  { id: 'auth', name: 'Auth Service', url: 'https://file-storage-backend-956n.onrender.com/health' },
];

export default function ServerWakeupModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [statuses, setStatuses] = useState({});
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    const hasSeen = localStorage.getItem('hasSeenServerWakeup');
    if (!hasSeen) {
      setIsOpen(true);
      localStorage.setItem('hasSeenServerWakeup', 'true');
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    // Reopen popup after 2 minutes
    setTimeout(() => {
      setIsOpen(true);
    }, 120000);
  };

  const checkStatuses = async () => {
    setIsChecking(true);
    const newStatuses = { ...statuses };
    
    // Set all to checking state
    services.forEach(s => newStatuses[s.id] = 'checking');
    setStatuses({ ...newStatuses });

    await Promise.all(
      services.map(async (service) => {
        try {
          const response = await fetch(`${service.url}?t=${Date.now()}`, {
            method: 'GET',
            headers: {
              'Accept': 'application/json'
            }
          });
          
          if (response.ok) {
            newStatuses[service.id] = 'online';
          } else {
            newStatuses[service.id] = 'error';
          }
        } catch (error) {
          // In case of CORS error or network failure
          newStatuses[service.id] = 'offline';
        }
        setStatuses({ ...newStatuses });
      })
    );
    
    setIsChecking(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 bg-white text-gray-700 px-4 py-2 font-medium text-sm border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
      >
        <Activity className="h-4 w-4 text-blue-600" />
        Server Status
      </button>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-xl max-w-2xl w-full relative flex flex-col text-left overflow-hidden"
            >
              <div className="flex justify-between items-start p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-medium text-gray-900">Backend Server Status</h2>
                    <p className="text-gray-500 mt-1 text-sm font-normal">
                      Connecting to Render services
                    </p>
                  </div>
                </div>
                <button 
                  onClick={handleClose}
                  className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors rounded-full p-2"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="bg-blue-50 rounded-xl p-4 mb-6 flex items-start gap-3">
                  <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700 font-medium leading-relaxed">
                    This application uses free Render services which automatically spin down after inactivity. 
                    It may take <span className="font-semibold text-blue-700">1 to 3 minutes</span> for them to wake up on the first request. 
                    Click the links below to manually ping them.
                  </p>
                </div>

                <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
                  {services.map((service) => (
                    <div key={service.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:shadow-sm transition-all group">
                      <div className="flex flex-col mb-3 sm:mb-0">
                        <span className="font-medium text-gray-800 text-sm flex items-center">
                          {service.name}
                        </span>
                        <a 
                          href={service.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:text-blue-800 truncate max-w-[280px] hover:underline transition-all mt-1 flex items-center"
                        >
                          {service.url}
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                      </div>
                      
                      <div className="flex items-center">
                        {statuses[service.id] === 'checking' && (
                          <span className="flex items-center text-xs text-gray-600 font-medium bg-gray-100 px-3 py-1.5 rounded-full">
                            <svg className="animate-spin -ml-1 mr-2 h-3 w-3 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Checking...
                          </span>
                        )}
                        {statuses[service.id] === 'online' && (
                          <span className="flex items-center text-xs text-green-700 font-medium bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
                            <div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
                            Online
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
