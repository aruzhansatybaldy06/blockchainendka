import React, { useEffect, useState } from "react";
import './App.css';

const MOCK_CERTIFICATES = [
  {
    id: 1,
    name: "Aruka",
    program: "Blockchain Basics",
    grade: "A+",
    image: "bafybeig6z3nuviljvvhtajdynh2wrbdipbxiwneiqtxxih2mcghtq7gvuu"
  },
  {
    id: 2,
    name: "Aknur",
    program: "Smart Contracts",
    grade: "A",
    image: "bafkreidjbvtkfadyeauormlqsbhho2gpuxc64ueri3cqoxqwn2yzwttgii"
  },
  {
    id: 3,
    name: "Firuza",
    program: "DeFi Development",
    grade: "B+",
    image: "bafkreicamn6k7dm2nsinoqpiw6avvf7zu3wfmu5isngsy2m4y4rc6lkohy"
  },
  {
    id: 4,
    name: "Group Mind Map",
    program: "Blockchain Basics",
    grade: "A+",
    image: "bafybeigb5skwmrupa432hrpksbzxqitavxt6xwjlmmg2phtmsmz3lpcyki"
  }
];

function App() {
  const [certificates, setCertificates] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Тут будет вызов контракта для получения NFT
    setCertificates(MOCK_CERTIFICATES);
  }, []);

  const filtered = certificates.filter(cert =>
    cert.name.toLowerCase().includes(search.toLowerCase()) ||
    cert.program.toLowerCase().includes(search.toLowerCase()) ||
    cert.grade.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>NFT Certificate Gallery</h1>
      <input
        type="text"
        placeholder="Search by name, program or grade..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p className="no-certificates">No certificates found.</p>
      ) : (
        <div className="gallery">
          {filtered.map(cert => (
            <div className="card" key={cert.id}>
              <img
                src={`https://gateway.pinata.cloud/ipfs/${cert.image}`}
                alt={`Certificate ${cert.id}`}
              />
              <div className="card-content">
                <p>Graduate: <span>{cert.name}</span></p>
                <p>Program: <span>{cert.program}</span></p>
                <p>Grade: <span>{cert.grade}</span></p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
