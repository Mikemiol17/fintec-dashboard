import React, { useState } from "react";

export default function BlockchainFinance() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const blockchainFeatures = [
    {
      id: 1,
      name: "Crypto Wallet Integration",
      icon: "💳",
      description: "Connect and manage cryptocurrency wallets",
      revenue: "$50-100k/year",
      features: [
        "Multi-chain wallet support (Bitcoin, Ethereum, Solana)",
        "Real-time crypto price tracking",
        "Secure wallet connections",
        "Transaction history",
        "Portfolio analysis",
      ],
      implementation: "Use Web3.js or Ethers.js",
    },
    {
      id: 2,
      name: "Smart Contract Invoicing",
      icon: "📝",
      description: "Automated invoicing with blockchain verification",
      revenue: "$100-200k/year",
      features: [
        "Self-executing invoices",
        "Automatic payment on conditions",
        "Immutable transaction records",
        "Reduced fraud",
        "Lower transaction costs",
      ],
      implementation: "Deploy on Ethereum or Polygon",
    },
    {
      id: 3,
      name: "Crypto Payroll",
      icon: "💰",
      description: "Pay employees in cryptocurrency",
      revenue: "$150-300k/year",
      features: [
        "Multi-currency payroll",
        "Instant settlements",
        "Tax compliance",
        "Lower fees than traditional banking",
        "Global payments",
      ],
      implementation: "Use Chainlink oracles for price feeds",
    },
    {
      id: 4,
      name: "NFT Business Assets",
      icon: "🎨",
      description: "Tokenize business assets as NFTs",
      revenue: "$75-150k/year",
      features: [
        "Ownership proof",
        "Asset verification",
        "Licensing",
        "Digital certificates",
        "Transferable ownership",
      ],
      implementation: "ERC-721 or ERC-1155 standards",
    },
    {
      id: 5,
      name: "DeFi Yield Farming",
      icon: "🌾",
      description: "Generate passive income from crypto assets",
      revenue: "$200-500k/year",
      features: [
        "Automated yield optimization",
        "Risk management",
        "Multi-protocol support",
        "Performance tracking",
        "Tax reporting",
      ],
      implementation: "Integrate with Aave, Curve, Yearn",
    },
    {
      id: 6,
      name: "Blockchain Auditing",
      icon: "🔍",
      description: "Immutable transaction audit logs",
      revenue: "$80-150k/year",
      features: [
        "Tamper-proof records",
        "Real-time verification",
        "Compliance tracking",
        "Regulatory reporting",
        "AI-powered anomaly detection",
      ],
      implementation: "Build on Polygon or Hyperledger",
    },
  ];

  const blockchainTutorials = [
    {
      id: 1,
      title: "Getting Started with Web3",
      duration: "45 min",
      level: "Beginner",
      content: "Learn blockchain basics, wallets, and Web3 concepts",
    },
    {
      id: 2,
      title: "Building Smart Contracts",
      duration: "2 hours",
      level: "Intermediate",
      content: "Write, deploy, and test Solidity smart contracts",
    },
    {
      id: 3,
      title: "DeFi Integration",
      duration: "1.5 hours",
      level: "Advanced",
      content: "Integrate DeFi protocols into your application",
    },
    {
      id: 4,
      title: "NFT Development",
      duration: "1 hour",
      level: "Intermediate",
      content: "Create and manage NFT collections",
    },
  ];

  const revenueProjection = [
    { feature: "Crypto Wallet", year1: "$75k", year2: "$250k", year3: "$750k" },
    { feature: "Smart Contracts", year1: "$150k", year2: "$500k", year3: "$1.5M" },
    { feature: "Crypto Payroll", year1: "$200k", year2: "$800k", year3: "$2.5M" },
    { feature: "NFT Assets", year1: "$100k", year2: "$350k", year3: "$1M" },
    { feature: "DeFi Farming", year1: "$300k", year2: "$1.2M", year3: "$4M" },
    { feature: "Blockchain Audit", year1: "$110k", year2: "$400k", year3: "$1.2M" },
  ];

  return (
    <div className="animate-slide-in">
      <h1 className="text-4xl font-bold mb-2">🔗 Blockchain Finance</h1>
      <p className="text-gray-600 mb-8">
        Combine traditional finance with blockchain technology for maximum earning potential
      </p>

      {!selectedFeature ? (
        <>
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {blockchainFeatures.map((feature) => (
              <div
                key={feature.id}
                onClick={() => setSelectedFeature(feature)}
                className="bg-white p-6 rounded-lg shadow-lg border-2 border-blue-500 cursor-pointer hover:shadow-xl transition-all transform hover:scale-105"
              >
                <div className="text-5xl mb-3">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-bold">{feature.revenue}</span>
                  <button className="text-blue-600 hover:underline">Learn More →</button>
                </div>
              </div>
            ))}
          </div>

          {/* Revenue Projection Table */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">📊 Revenue Projection (Blockchain Features)</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="p-4 font-bold">Feature</th>
                    <th className="p-4 font-bold">Year 1</th>
                    <th className="p-4 font-bold">Year 2</th>
                    <th className="p-4 font-bold">Year 3</th>
                  </tr>
                </thead>
                <tbody>
                  {revenueProjection.map((item, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="p-4 font-semibold">{item.feature}</td>
                      <td className="p-4 text-green-600">{item.year1}</td>
                      <td className="p-4 text-green-600">{item.year2}</td>
                      <td className="p-4 text-green-600">{item.year3}</td>
                    </tr>
                  ))}
                  <tr className="bg-blue-50 font-bold">
                    <td className="p-4">TOTAL</td>
                    <td className="p-4 text-green-700">$935k</td>
                    <td className="p-4 text-green-700">$3.5M</td>
                    <td className="p-4 text-green-700">$10.95M</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Blockchain Tutorials */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">📚 Blockchain Tutorials</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blockchainTutorials.map((tutorial) => (
                <div key={tutorial.id} className="bg-gradient-to-br from-purple-100 to-blue-100 p-6 rounded-lg hover:shadow-lg transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold">{tutorial.title}</h3>
                    <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold">
                      {tutorial.level}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">{tutorial.content}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">⏱️ {tutorial.duration}</span>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-semibold">
                      Start Learning
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Implementation Roadmap */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">🚀 Implementation Roadmap</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-green-600 pl-6">
                <h3 className="text-lg font-bold mb-2">Phase 1: Month 1-2 (MVP)</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>✓ Build Crypto Wallet Integration</li>
                  <li>✓ Create blockchain tutorials</li>
                  <li>✓ Deploy on Polygon testnet</li>
                  <li>✓ Beta with 100 users</li>
                </ul>
              </div>
              <div className="border-l-4 border-blue-600 pl-6">
                <h3 className="text-lg font-bold mb-2">Phase 2: Month 3-4 (Scale)</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>✓ Launch Smart Contract Invoicing</li>
                  <li>✓ Implement Crypto Payroll</li>
                  <li>✓ Mainnet deployment</li>
                  <li>✓ 500+ active users</li>
                </ul>
              </div>
              <div className="border-l-4 border-purple-600 pl-6">
                <h3 className="text-lg font-bold mb-2">Phase 3: Month 5-6 (Monetize)</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>✓ Launch NFT Business Assets</li>
                  <li>✓ DeFi Yield Farming integration</li>
                  <li>✓ Blockchain Auditing service</li>
                  <li>✓ Premium subscription tiers</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Feature Details */
        <div className="bg-white p-8 rounded-lg shadow-lg mb-8 animate-slide-in">
          <button
            onClick={() => setSelectedFeature(null)}
            className="mb-6 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            ← Back
          </button>

          <div className="flex items-start gap-6 mb-8">
            <div className="text-6xl">{selectedFeature.icon}</div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">{selectedFeature.name}</h2>
              <p className="text-gray-600 mb-4">{selectedFeature.description}</p>
              <span className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full font-semibold">
                Potential Revenue: {selectedFeature.revenue}
              </span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">✨ Key Features</h3>
            <ul className="space-y-3">
              {selectedFeature.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h3 className="text-lg font-bold mb-2">💻 Implementation</h3>
            <p className="text-gray-700">{selectedFeature.implementation}</p>
          </div>

          <div className="flex gap-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
              🚀 Start Building
            </button>
            <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold">
              📚 View Tutorial
            </button>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold">
              💡 Ask AI Assistant
            </button>
          </div>
        </div>
      )}
    </div>
  );
}