import React from "react";

export default function RevenueModel() {
  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-3xl font-bold mb-8 text-blue-600">
          💡 FinTec Revenue Model
        </h2>

        {/* Year 1 Breakdown */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">
            📊 YEAR 1 - FinTec Projections
          </h3>

          <div className="bg-blue-50 p-6 rounded-lg mb-6 border-l-4 border-blue-600">
            <p className="text-gray-700 mb-3">
              <strong>Starting Point:</strong> FinTec MVP (Dashboard,
              Analytics, Predictions, Business Hub)
            </p>
            <p className="text-gray-700">
              <strong>Marketing:</strong> Product launch, online demo,
              community outreach, social media
            </p>
          </div>

          <div className="space-y-6 mb-8">
            {/* Freemium Tier */}
            <div className="bg-white border-2 border-gray-300 p-6 rounded-lg">
              <h4 className="text-xl font-bold mb-4 text-gray-800">
                FREE TIER - Dashboard, Basic Analytics
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <p className="text-gray-600 mb-2">
                    <strong>Target Users:</strong>
                  </p>
                  <ul className="text-gray-700 space-y-2">
                    <li>
                      ✓ Month 1-3: 10-20 users (classmates, friends, professor)
                    </li>
                    <li>
                      ✓ Month 4-6: 20-30 users (university demo, word of mouth)
                    </li>
                    <li>
                      <strong>Year 1 Total: ~50 free users</strong>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded">
                  <p className="text-gray-600 mb-2">
                    <strong>How We Get These:</strong>
                  </p>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li>• Class presentation (10-15)</li>
                    <li>• University demo day (5-10)</li>
                    <li>• Student social media (5-10/month)</li>
                    <li>• Word of mouth (5-10/month)</li>
                    <li>• Professor recommendations (5-10)</li>
                  </ul>
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded border-l-4 border-yellow-400">
                <p className="text-gray-700">
                  <strong>Revenue:</strong> $0 (Free tier) ✓ Builds user base
                </p>
              </div>
            </div>

            {/* Starter Tier */}
            <div className="bg-white border-2 border-green-300 p-6 rounded-lg">
              <h4 className="text-xl font-bold mb-4 text-gray-800">
                STARTER TIER - $29/month (Up to 5 employees)
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <p className="text-gray-600 mb-2">
                    <strong>Realistic Conversion:</strong>
                  </p>
                  <ul className="text-gray-700 space-y-2">
                    <li>✓ Conversion rate: 5-10% (university project support)</li>
                    <li>✓ Of 50 free users: ~5-10 convert</li>
                    <li>✓ New signups also convert: ~2-3</li>
                    <li>
                      <strong>Year 1 Total: ~10 Starter users</strong>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded">
                  <p className="text-gray-600 mb-2">
                    <strong>Why 5-10% Conversion?</strong>
                  </p>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li>• University community support</li>
                    <li>• Project demonstration builds trust</li>
                    <li>• Lower price point for students</li>
                    <li>• Professor endorsement</li>
                  </ul>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded border-l-4 border-green-400">
                <p className="text-gray-700 mb-2">
                  <strong>Calculation:</strong> 10 users × $29/month × 6 months ={" "}
                  <strong className="text-green-700">$1,740</strong>
                </p>
                <p className="text-sm text-gray-600">
                  Note: Project runs for 6 months, 80% retention = $1,392
                </p>
              </div>
            </div>

            {/* Professional Tier */}
            <div className="bg-white border-2 border-blue-300 p-6 rounded-lg">
              <h4 className="text-xl font-bold mb-4 text-gray-800">
                PROFESSIONAL TIER - $99/month (Up to 50 employees)
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <p className="text-gray-600 mb-2">
                    <strong>Realistic Conversion:</strong>
                  </p>
                  <ul className="text-gray-700 space-y-2">
                    <li>✓ Conversion rate: 0.5-1% (harder sell for students)</li>
                    <li>✓ Of 50 free users: ~0-1 convert</li>
                    <li>✓ New signups also convert: ~0-1</li>
                    <li>
                      <strong>Year 1 Total: ~1-2 Pro users</strong>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded">
                  <p className="text-gray-600 mb-2">
                    <strong>Why Lower Conversion?</strong>
                  </p>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li>• Higher price point for students</li>
                    <li>• Limited business needs</li>
                    <li>• Project duration limits</li>
                    <li>• Budget constraints</li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-400">
                <p className="text-gray-700 mb-2">
                  <strong>Calculation:</strong> 1 user × $99/month × 3 months ={" "}
                  <strong className="text-blue-700">$297</strong>
                </p>
                <p className="text-sm text-gray-600">
                  Note: Single user for 3 months = $297
                </p>
              </div>
            </div>

            {/* Enterprise Tier */}
            <div className="bg-white border-2 border-purple-300 p-6 rounded-lg">
              <h4 className="text-xl font-bold mb-4 text-gray-800">
                ENTERPRISE TIER - Custom ($299-999/month)
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <p className="text-gray-600 mb-2">
                    <strong>Realistic Expectations:</strong>
                  </p>
                  <ul className="text-gray-700 space-y-2">
                    <li>✓ Not applicable for university project</li>
                    <li>✓ Focus on student/faculty users</li>
                    <li>✓ Enterprise sales not realistic</li>
                    <li>
                      <strong>Year 1 Total: 0 enterprise deals</strong>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-50 p-4 rounded">
                  <p className="text-gray-600 mb-2">
                    <strong>Why No Enterprise?</strong>
                  </p>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li>• University project scope limited</li>
                    <li>• No enterprise sales experience</li>
                    <li>• Focus on academic validation</li>
                    <li>• Time constraints (6 months)</li>
                  </ul>
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded border-l-4 border-purple-400">
                <p className="text-gray-700 mb-2">
                  <strong>Calculation:</strong> No enterprise sales ={" "}
                  <strong className="text-purple-700">$0</strong>
                </p>
                <p className="text-sm text-gray-600">
                  Focus on student and faculty users only
                </p>
              </div>
            </div>
          </div>

          {/* Year 1 Summary */}
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-8 rounded-lg border-2 border-blue-500">
            <h4 className="text-2xl font-bold mb-6 text-gray-800">
              Year 1 UNIVERSITY PROJECT TOTAL
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-700 mb-3">
                  <strong>Subscription Revenue:</strong>
                </p>
                <ul className="text-gray-700 space-y-2 mb-4">
                  <li>Starter Tier: $1,392</li>
                  <li>Professional Tier: $297</li>
                  <li>Enterprise: $0</li>
                  <li className="font-bold text-lg border-t-2 pt-2">
                    Subtotal: $1,689
                  </li>
                </ul>
              </div>

              <div className="bg-white p-4 rounded">
                <p className="text-gray-700 mb-3">
                  <strong>Other Revenue:</strong>
                </p>
                <ul className="text-gray-700 space-y-2 mb-4">
                  <li>API usage (1 user × $20): $20</li>
                  <li>Add-on features: $50</li>
                  <li>Consulting (project help): $100</li>
                  <li className="font-bold text-lg border-t-2 pt-2">
                    Subtotal: $170
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t-2 border-blue-500">
              <p className="text-3xl font-bold text-blue-700">
                💰 UNIVERSITY PROJECT YEAR 1: ~$1,800 - $2,000
              </p>
              <p className="text-gray-700 mt-3">
                (Realistic for 6-month university project)
              </p>
            </div>
          </div>
        </div>

        {/* Future Growth Potential */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">
            📈 FUTURE GROWTH POTENTIAL
          </h3>

          <div className="space-y-4">
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
              <h4 className="font-bold text-green-800 mb-3">
                After Graduation: $5,000 - $10,000/year
              </h4>
              <p className="text-gray-700 mb-3">Assumptions:</p>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>
                  ✓ Continue with 20-30 student users
                </li>
                <li>
                  ✓ Add 5-10 small business users
                </li>
                <li>✓ Part-time maintenance</li>
                <li>
                  ✓ Focus on academic institutions
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
              <h4 className="font-bold text-blue-800 mb-3">
                3-5 Years: $20,000 - $50,000/year
              </h4>
              <p className="text-gray-700 mb-3">Assumptions:</p>
              <ul className="text-gray-700 space-y-2 text-sm">
                <li>
                  ✓ Expand to other universities
                </li>
                <li>✓ 50-100 active users</li>
                <li>✓ Partnerships with schools</li>
                <li>✓ Educational licensing model</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Project Costs */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">
            💸 University Project Costs
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-gray-700 text-white">
                <tr>
                  <th className="p-4 text-left">Expense</th>
                  <th className="p-4 text-right">Project Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-300 hover:bg-gray-50">
                  <td className="p-4">Cloud Hosting (AWS Free Tier)</td>
                  <td className="p-4 text-right">$0</td>
                </tr>
                <tr className="border-b border-gray-300 hover:bg-gray-50">
                  <td className="p-4">Domain Name</td>
                  <td className="p-4 text-right">$15</td>
                </tr>
                <tr className="border-b border-gray-300 hover:bg-gray-50">
                  <td className="p-4">Payment Processing (Stripe)</td>
                  <td className="p-4 text-right">$50</td>
                </tr>
                <tr className="border-b border-gray-300 hover:bg-gray-50">
                  <td className="p-4">Development Tools</td>
                  <td className="p-4 text-right">$0 (Student Free Tier)</td>
                </tr>
                <tr className="border-b border-gray-300 hover:bg-gray-50">
                  <td className="p-4">Marketing (University)</td>
                  <td className="p-4 text-right">$20</td>
                </tr>
                <tr className="bg-gray-200">
                  <td className="p-4 font-bold">TOTAL COSTS</td>
                  <td className="p-4 text-right font-bold">$85</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Project Profit */}
        <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-8 rounded-lg border-2 border-green-500">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">
            📊 University Project Profit
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-600 mb-2">6-Month Project</p>
              <p className="text-3xl font-bold text-green-600 mb-2">
                $1,715
              </p>
              <p className="text-sm text-gray-600 mb-3">Revenue - Costs</p>
              <p className="text-xs text-gray-500">Revenue: $1,800 | Costs: $85</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-600 mb-2">Learning Value</p>
              <p className="text-3xl font-bold text-blue-600 mb-2">
                Priceless
              </p>
              <p className="text-sm text-gray-600 mb-3">Skills & Experience</p>
              <p className="text-xs text-gray-500">Full-stack development + Business model</p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t-2 border-green-500">
            <p className="text-gray-700 text-lg">
              ✅ Successful university project with real-world application!
            </p>
          </div>
        </div>
      </div>

      {/* Key Metrics Explained */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h3 className="text-2xl font-bold mb-6 text-gray-800">
          📍 University Project Metrics
        </h3>

        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-600">
            <h4 className="font-bold text-blue-800 mb-2">
              Conversion Rate (10-20% for Starter)
            </h4>
            <p className="text-gray-700 text-sm">
              Of every 10 students who try the free version, 1-2 actually pay. This
              is <strong>higher than typical</strong> because of university community support
              and project validation.
            </p>
          </div>

          <div className="bg-green-50 p-4 rounded border-l-4 border-green-600">
            <h4 className="font-bold text-green-800 mb-2">
              Project Duration (6 months)
            </h4>
            <p className="text-gray-700 text-sm">
              University projects typically run one semester. This limits revenue
              potential but <strong>maximizes learning</strong>. Focus is on demonstration
              of skills, not profit maximization.
            </p>
          </div>

          <div className="bg-purple-50 p-4 rounded border-l-4 border-purple-600">
            <h4 className="font-bold text-purple-800 mb-2">
              User Acquisition Cost (Low)
            </h4>
            <p className="text-gray-700 text-sm">
              Marketing cost is minimal ($20 total) using university channels.
              Most users come from class presentations and word of mouth.
              <strong>Excellent ROI</strong> for academic environment.
            </p>
          </div>

          <div className="bg-orange-50 p-4 rounded border-l-4 border-orange-600">
            <h4 className="font-bold text-orange-800 mb-2">
              Academic Value vs Revenue
            </h4>
            <p className="text-gray-700 text-sm">
              While revenue is modest ($1,800), the <strong>educational value</strong>
              includes full-stack development, business planning, user experience design,
              and real-world deployment experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
