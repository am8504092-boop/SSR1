
import React, { useState, useEffect } from 'react';
import { LockClosedIcon, ArrowPathIcon } from './icons';

interface BrowserPanelProps {
  url: string;
  onUrlSubmit: (url: string) => void;
}

export const BrowserPanel: React.FC<BrowserPanelProps> = ({ url, onUrlSubmit }) => {
    const [addressBarUrl, setAddressBarUrl] = useState(url);
    const [iframeKey, setIframeKey] = useState(Date.now());

    useEffect(() => {
        setAddressBarUrl(url);
    }, [url]);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUrlSubmit(addressBarUrl);
    };

    const handleRefresh = () => {
        setIframeKey(Date.now());
    };

    return (
        <div className="flex flex-col h-full bg-slate-900">
            <div className="p-2 bg-slate-800 border-b border-slate-700">
                <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                    <div className="flex-1 relative flex items-center">
                        <LockClosedIcon className="absolute right-3 w-4 h-4 text-slate-400" />
                        <input 
                            type="text"
                            value={addressBarUrl}
                            onChange={(e) => setAddressBarUrl(e.target.value)}
                            className="w-full bg-slate-700 border border-slate-600 rounded-md py-1.5 pr-9 pl-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                        />
                    </div>
                    <button type="button" onClick={handleRefresh} className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-md transition-colors">
                        <ArrowPathIcon />
                    </button>
                </form>
            </div>
            <div className="flex-1 bg-white">
                <iframe 
                    key={iframeKey}
                    src={url}
                    title="AI Controlled Browser"
                    className="w-full h-full border-0"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                ></iframe>
            </div>
        </div>
    );
};
   