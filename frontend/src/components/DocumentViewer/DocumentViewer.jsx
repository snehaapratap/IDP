import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../store/api.js';
import ChatInterface from '../ChatInterface/ChatInterface.jsx';

const DocumentViewer = () => {
  const { id } = useParams();
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('text');

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const response = await api.get(`/documents/${id}`);
        setDocument(response.data);
      } catch (error) {
        console.error('Error fetching document:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [id]);

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!document) {
    return <div className="text-center py-12">Document not found</div>;
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{document.originalFilename}</h1>
        <div className="flex items-center gap-4">
          <span className={`px-3 py-1 rounded-full text-sm ${
            document.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
          }`}>
            {document.status}
          </span>
          <span className="text-gray-500">
            {document.metadata?.totalPages || 1} pages
          </span>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('text')}
              className={`px-6 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'text' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500'
              }`}
            >
              Extracted Text
            </button>
            <button
              onClick={() => setActiveTab('keywords')}
              className={`px-6 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'keywords' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500'
              }`}
            >
              Keywords
            </button>
            <button
              onClick={() => setActiveTab('entities')}
              className={`px-6 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'entities' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500'
              }`}
            >
              Entities
            </button>
            <button
              onClick={() => setActiveTab('summary')}
              className={`px-6 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'summary' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500'
              }`}
            >
              Summary
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'text' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Extracted Text</h3>
              <pre className="whitespace-pre-wrap text-sm text-gray-700 bg-gray-50 p-4 rounded">
                {document.pages[0]?.extractedText || 'No text extracted'}
              </pre>
            </div>
          )}

          {activeTab === 'keywords' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {document.keywords?.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'entities' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Entities</h3>
              <div className="space-y-2">
                {document.entities?.map((entity, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded">
                    <span className="font-medium">{entity.text}</span>
                    <span className="ml-2 text-sm text-gray-500">({entity.label})</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'summary' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Summary</h3>
              <p className="text-gray-700">{document.summary || 'No summary available yet.'}</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6">
        <ChatInterface documentId={id} />
      </div>
    </div>
  );
};

export default DocumentViewer;

