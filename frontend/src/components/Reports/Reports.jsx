import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const Reports = () => {
  const { items } = useSelector((state) => state.documents);
  const [stats, setStats] = useState({});

  useEffect(() => {
    const processed = items.filter((doc) => doc.status === 'completed').length;
    const totalKeywords = items.reduce((sum, doc) => sum + (doc.keywords?.length || 0), 0);
    const totalEntities = items.reduce((sum, doc) => sum + (doc.entities?.length || 0), 0);
    
    setStats({
      totalDocuments: items.length,
      processed,
      totalKeywords,
      totalEntities,
    });
  }, [items]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Reports & Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Documents</h3>
          <p className="text-3xl font-bold text-primary-600">{stats.totalDocuments}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Processed</h3>
          <p className="text-3xl font-bold text-green-600">{stats.processed}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Keywords</h3>
          <p className="text-3xl font-bold text-yellow-600">{stats.totalKeywords}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Entities</h3>
          <p className="text-3xl font-bold text-purple-600">{stats.totalEntities}</p>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Processing Status</h2>
        <div className="space-y-3">
          {items.map((doc) => (
            <div key={doc._id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm font-medium text-gray-900">{doc.originalFilename}</span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">{doc.status}</span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      doc.status === 'completed' ? 'bg-green-600' : 
                      doc.status === 'processing' ? 'bg-yellow-600' : 
                      'bg-red-600'
                    }`}
                    style={{
                      width: doc.status === 'completed' ? '100%' : 
                             doc.status === 'processing' ? '50%' : 
                             '100%',
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;

