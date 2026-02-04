import { useEffect, useState } from "react";

export default function App() {
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [showAll, setShowAll] = useState(false);
  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

  // Fetch leads
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          phone: u.phone,
          notes: localStorage.getItem(`notes-${u.id}`) || "",
          summary: localStorage.getItem(`summary-${u.id}`) || "",
        }));
        setLeads(formatted);
      });
  }, []);

  const openModal = (lead) => {
    setSelectedLead(lead);
    setNotes(lead.notes);
    setSummary(lead.summary);
  };

  const saveNotes = () => {
    const updated = leads.map((l) =>
      l.id === selectedLead.id ? { ...l, notes, summary } : l,
    );

    localStorage.setItem(`notes-${selectedLead.id}`, notes);
    localStorage.setItem(`summary-${selectedLead.id}`, summary);

    setLeads(updated);
    setSelectedLead(null);
  };

  // Simulated AI summary (max 20 words)
  const generateSummary = async () => {
    const res = await fetch(`${API_BASE_URL}/generate-summary`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ notes }),
    });
    console.log("API Base URL:", API_BASE_URL);
    console.log("Response:", res);
    console.log("notes:", notes);
    const data = await res.json();

    setSummary(data.summary);
    localStorage.setItem(`summary-${selectedLead.id}`, data.summary);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Lead Sync + Notes</h1>
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-4 py-2 bg-indigo-600 text-white rounded"
        >
          {showAll ? "Hide All Saved" : "View All Saved"}
        </button>
      </div>

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-200 text-left">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Phone</th>
            <th className="p-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-t">
              <td className="p-3">{lead.name}</td>
              <td className="p-3">{lead.email}</td>
              <td className="p-3">{lead.phone}</td>
              <td className="p-3 space-x-2">
                <button
                  onClick={() => openModal(lead)}
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                >
                  Add Notes
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showAll && (
        <div className="mt-8 bg-white rounded shadow p-4">
          <h2 className="text-lg font-semibold mb-4">
            Saved Notes & Summaries
          </h2>
          {leads.filter((l) => l.notes || l.summary).length === 0 && (
            <p className="text-gray-500">No saved data yet.</p>
          )}
          {leads
            .filter((l) => l.notes || l.summary)
            .map((l) => (
              <div key={l.id} className="border-b pb-3 mb-3">
                <h3 className="font-medium">{l.name}</h3>
                {l.notes && (
                  <p className="text-sm">
                    <strong>Notes:</strong> {l.notes}
                  </p>
                )}
                {l.summary && (
                  <p className="text-sm text-gray-700">
                    <strong>Summary:</strong> {l.summary}
                  </p>
                )}
              </div>
            ))}
        </div>
      )}

      {selectedLead && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white w-full max-w-lg rounded p-6">
            <h2 className="text-xl font-semibold mb-3">
              Notes for {selectedLead.name}
            </h2>

            <textarea
              className="w-full border rounded p-2 mb-3"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <button
              onClick={generateSummary}
              className="mb-3 px-3 py-1 bg-purple-600 text-white rounded"
            >
              Generate Summary using AI
            </button>

            {summary && (
              <div className="text-sm bg-gray-100 p-2 rounded mb-3">
                <strong>Summary:</strong> {summary}
              </div>
            )}

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setSelectedLead(null)}
                className="px-3 py-1 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={saveNotes}
                className="px-3 py-1 bg-green-600 text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// import { useEffect, useState } from "react";

// export default function App() {
//   const [leads, setLeads] = useState([]);
//   const [selectedLead, setSelectedLead] = useState(null);
//   const [notes, setNotes] = useState("");
//   const [summary, setSummary] = useState("");

//   // Fetch leads
//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then(res => res.json())
//       .then(data => {
//         const formatted = data.map(u => ({
//           id: u.id,
//           name: u.name,
//           email: u.email,
//           phone: u.phone,
//           notes: localStorage.getItem(`notes-${u.id}`) || "",
//           summary: localStorage.getItem(`summary-${u.id}`) || ""
//         }));
//         setLeads(formatted);
//       });
//   }, []);

//   const openModal = (lead) => {
//     setSelectedLead(lead);
//     setNotes(lead.notes);
//     setSummary(lead.summary);
//   };

//   const saveNotes = () => {
//     const updated = leads.map(l =>
//       l.id === selectedLead.id
//         ? { ...l, notes, summary }
//         : l
//     );

//     localStorage.setItem(`notes-${selectedLead.id}`, notes);
//     localStorage.setItem(`summary-${selectedLead.id}`, summary);

//     setLeads(updated);
//     setSelectedLead(null);
//   };

//   // Fake AI summary (replace with backend / LLM call)
//   const generateSummary = async () => {
//     const words = notes.split(" ").slice(0, 20).join(" ");
//     setSummary(words);
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <h1 className="text-2xl font-bold mb-6">Lead Sync + Notes</h1>

//       <table className="w-full bg-white rounded shadow">
//         <thead className="bg-gray-200 text-left">
//           <tr>
//             <th className="p-3">Name</th>
//             <th className="p-3">Email</th>
//             <th className="p-3">Phone</th>
//             <th className="p-3">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {leads.map(lead => (
//             <tr key={lead.id} className="border-t">
//               <td className="p-3">{lead.name}</td>
//               <td className="p-3">{lead.email}</td>
//               <td className="p-3">{lead.phone}</td>
//               <td className="p-3">
//                 <button
//                   onClick={() => openModal(lead)}
//                   className="px-3 py-1 bg-blue-600 text-white rounded"
//                 >
//                   Add Notes
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {selectedLead && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white w-full max-w-lg rounded p-6">
//             <h2 className="text-xl font-semibold mb-3">
//               Notes for {selectedLead.name}
//             </h2>

//             <textarea
//               className="w-full border rounded p-2 mb-3"
//               rows={4}
//               value={notes}
//               onChange={e => setNotes(e.target.value)}
//             />

//             <button
//               onClick={generateSummary}
//               className="mb-3 px-3 py-1 bg-purple-600 text-white rounded"
//             >
//               Generate Summary using AI
//             </button>

//             {summary && (
//               <div className="text-sm bg-gray-100 p-2 rounded mb-3">
//                 <strong>Summary:</strong> {summary}
//               </div>
//             )}

//             <div className="flex justify-end gap-2">
//               <button
//                 onClick={() => setSelectedLead(null)}
//                 className="px-3 py-1 border rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={saveNotes}
//                 className="px-3 py-1 bg-green-600 text-white rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
