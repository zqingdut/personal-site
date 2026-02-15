"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [news, setNews] = useState<any[]>([]);
  const [sources, setSources] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // New Source Form
  const [newSource, setNewSource] = useState({ name: "", url: "", type: "RSS" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [newsRes, sourcesRes] = await Promise.all([
        fetch('/api/admin?type=news').then(r => r.json()),
        fetch('/api/admin?type=sources').then(r => r.json())
      ]);
      setNews(Array.isArray(newsRes) ? newsRes : []);
      setSources(Array.isArray(sourcesRes) ? sourcesRes : []);
    } catch (e) {
      console.error("Failed to load admin data", e);
    }
    setLoading(false);
  };

  const handlePublish = async (recordId: string, currentStatus: any) => {
    // Check if status is object or string (Feishu quirk)
    const statusStr = typeof currentStatus === 'object' ? currentStatus?.value : currentStatus;
    const newStatus = statusStr === "Published" ? "Draft" : "Published";
    
    await fetch('/api/admin', {
      method: "PUT",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recordId, status: newStatus })
    });
    // Optimistic update or refresh
    loadData(); 
  };

  const handleAddSource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    try {
      await fetch('/api/admin', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSource)
      });
      setNewSource({ ...newSource, name: "", url: "" }); // Keep type
      loadData();
    } catch (e) {
      console.error(e);
    }
    setIsSubmitting(false);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-50 text-black p-4 md:p-8 font-sans">
      <header className="max-w-6xl mx-auto mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Niko's Admin</h1>
          <p className="text-sm text-gray-500">Manage your content empire</p>
        </div>
        <a href="/" className="text-sm font-medium text-gray-600 hover:text-black hover:underline">View Site →</a>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* --- LEFT: NEWS MANAGER --- */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <span>📰 News Queue</span>
              <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold">{news.length}</span>
            </h2>
            <button onClick={loadData} className="text-xs text-gray-400 hover:text-gray-600">Refresh</button>
          </div>
          
          <div className="p-0 max-h-[600px] overflow-y-auto divide-y divide-gray-50">
            {news.map((item: any) => {
              // Extract status value safely
              // Feishu fields return raw values. SingleSelect often returns the string name if simple view, or object.
              // We'll rely on the API wrapper. Let's assume text for now.
              // If it's an object/array, we need to dig.
              const rawStatus = item.fields.Status;
              // If array (common in Feishu API for selects): [{text: "Draft", ...}] or just "Draft"
              let statusText = "Draft";
              if (Array.isArray(rawStatus)) statusText = rawStatus[0]?.text || rawStatus[0] || "Draft";
              else if (typeof rawStatus === 'string') statusText = rawStatus;
              
              const isPub = statusText === "Published";

              return (
                <div key={item.record_id} className="p-4 hover:bg-gray-50 transition flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-medium text-sm text-gray-900 leading-snug">{item.fields.Title}</h3>
                    <button 
                      onClick={() => handlePublish(item.record_id, statusText)}
                      className={`shrink-0 text-[10px] uppercase font-bold px-2 py-1 rounded border transition ${
                        isPub 
                        ? "bg-green-50 text-green-600 border-green-200 hover:bg-green-100" 
                        : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      {isPub ? "Published" : "Draft"}
                    </button>
                  </div>
                  
                  {item.fields.Summary && (
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{item.fields.Summary}</p>
                  )}
                  
                  <div className="flex justify-between items-center mt-1">
                    <div className="flex items-center gap-2 text-[10px] text-gray-400">
                      <span>{new Date(item.fields.Date).toLocaleDateString()}</span>
                      {item.fields.URL && (
                        <a href={item.fields.URL.link} target="_blank" className="hover:text-blue-500 hover:underline">Source ↗</a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            {news.length === 0 && <div className="p-8 text-center text-gray-400 text-sm">No news found. Run the fetcher!</div>}
          </div>
        </section>

        {/* --- RIGHT: SOURCE MANAGER --- */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-fit">
           <div className="p-6 border-b border-gray-50 bg-gray-50/50">
            <h2 className="font-semibold text-gray-800">📡 Feed Sources</h2>
          </div>
          
          <div className="p-6 border-b border-gray-100">
             <form onSubmit={handleAddSource} className="space-y-3">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Source Name (e.g. Hacker News)" 
                  className="flex-1 p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-500"
                  value={newSource.name} 
                  onChange={e => setNewSource({...newSource, name: e.target.value})}
                  required
                />
                <select 
                  className="w-24 p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-500 bg-white"
                  value={newSource.type} 
                  onChange={e => setNewSource({...newSource, type: e.target.value})}
                >
                  <option value="RSS">RSS</option>
                  <option value="Web">Web</option>
                </select>
              </div>
              <div className="flex gap-2">
                <input 
                  type="url" 
                  placeholder="Feed URL" 
                  className="flex-1 p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-blue-500"
                  value={newSource.url} 
                  onChange={e => setNewSource({...newSource, url: e.target.value})}
                  required
                />
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-black text-white px-4 py-2 rounded text-sm font-medium hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {isSubmitting ? "Adding..." : "Add"}
                </button>
              </div>
            </form>
          </div>

          <div className="divide-y divide-gray-50 max-h-[400px] overflow-y-auto">
            {sources.map((src: any) => (
              <div key={src.record_id} className="p-4 flex justify-between items-center group hover:bg-gray-50 transition">
                <div className="min-w-0 pr-4">
                  <div className="font-medium text-sm text-gray-900 truncate">{src.fields.Name}</div>
                  <div className="text-xs text-gray-400 truncate font-mono mt-0.5">{src.fields.URL?.link || src.fields.URL}</div>
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{src.fields.Type}</span>
                  <div className={`w-2 h-2 rounded-full ${src.fields.Enabled ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                </div>
              </div>
            ))}
            {sources.length === 0 && <div className="p-6 text-center text-gray-400 text-sm">No sources configured yet.</div>}
          </div>
        </section>

      </div>
    </div>
  );
}
