import React, { useState } from "react";

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: "", content: "" });

  const openModal = (title, content) => {
    setModalContent({ title, content });
    setShowModal(true);
  };

  const footerSections = [
    {
      title: "Product",
      links: [
        { 
          name: "Dashboard", 
          action: () => onNavigate("dashboard"),
          info: "Real-time financial overview with key metrics"
        },
        { 
          name: "Analytics", 
          action: () => onNavigate("analytics"),
          info: "Deep dive into your financial data"
        },
        { 
          name: "Predictions", 
          action: () => onNavigate("predictions"),
          info: "AI-powered financial forecasting"
        },
        { 
          name: "Business Hub", 
          action: () => onNavigate("business"),
          info: "Manage tools and integrations"
        },
        { 
          name: "Security", 
          action: () => onNavigate("cybersecurity"),
          info: "Protect your financial data"
        },
        { 
          name: "Pricing", 
          action: () => openModal("Pricing Plans", `
STARTER PLAN - $29/month
• Up to 5 employees
• Basic analytics
• Email support
• 2GB storage

PROFESSIONAL PLAN - $99/month
• Up to 50 employees
• Advanced analytics
• Priority support
• 50GB storage
• API access

ENTERPRISE PLAN - Custom
• Unlimited employees
• Custom integrations
• 24/7 dedicated support
• Unlimited storage
• White-label options
          `)
        },
      ],
    },
    {
      title: "Company",
      links: [
        { 
          name: "About Us", 
          action: () => openModal("About FinTec", `
FinTec is a leading financial management platform that empowers businesses of all sizes to manage their finances efficiently.

Founded in 2025,where we help Business organisation to monitize their daily routine by use of AI-powered tools and analytics.

Our Mission: To democratize financial management and make it accessible to every business.

Our Vision: To become the most trusted financial platform for growing businesses worldwide.

Team: 6 dedicated professionals from finance, technology, and business domains.
          `)
        },
        { 
          name: "Blog", 
          action: () => openModal("FinTec Blog", `
Latest Articles:

1. "5 Ways to Reduce Business Expenses" - Updated 2025-12-28
2. "AI in Financial Forecasting" - Updated 2025-12-20
3. "Payroll Best Practices for SMEs" - Updated 2025-12-15
4. "GDPR Compliance Guide" - Updated 2025-12-10
5. "Scaling Your Business Finances" - Updated 2025-12-05

Subscribe to our blog for weekly financial insights and tips.
          `)
        },
        { 
          name: "Careers", 
          action: () => openModal("Join Our Team", `
Open Positions:

1. Senior Full-Stack Developer
   Location: Worldwide
   Salary: $150k - $180k

2. Product Manager
   Location: Remote
   Salary: $130k - $160k

3. Financial Analyst
   Location: Remote
   Salary: $100k - $130k

4. Customer Success Manager
   Location: Remote
   Salary: $80k - $110k

5. UX/UI Designer
   Location: Remote
   Salary: $110k - $140k

Apply at: careers@fintec.com
          `)
        },
        { 
          name: "Press", 
          action: () => openModal("Press & Media", `
Recent Press Releases:

• FinTec Raises $10M Series A Funding - Dec 2025
• FinTec Named "Best Financial Software" - Nov 2025
• Partnership with Stripe Announced - Oct 2025
• 1 Million Transactions Milestone - Sep 2025

Media Inquiries: press@fintec.com
Press Kit: https://fintec.com/press-kit
          `)
        },
        { 
          name: "Contact", 
          action: () => openModal("Contact FinTec", `
Main Office:
FinTec Inc.
Limuru  Way
Nairobi, Tigoni 94105
Kenya

Phone: 072000000
Email: support@fintec.com
Website: https://fintec.com

Support Hours:
Monday - Friday: 9:00 AM - 6:00 PM (GMT)
Saturday: 10:00 AM - 4:00 PM (GMT)
Sunday: Closed

For emergency support: emergency@fintec.com
          `)
        },
        { 
          name: "Partners", 
          action: () => openModal("Partner Program", `
Become a FinTec Partner

Benefits:
• 20-30% revenue share
• Co-marketing opportunities
• Dedicated partner manager
• Technical support
• Training programs

Partner Tiers:
BRONZE - $10k/year
• Basic integration support
• Marketing materials

SILVER - $25k/year
• Priority support
• Co-branded solutions
• 2 training sessions/year

GOLD - $50k/year
• Dedicated account manager
• Custom integrations
• Quarterly business reviews

Apply: partners@fintec.com
          `)
        },
      ],
    },
    {
      title: "Resources",
      links: [
        { 
          name: "Documentation", 
          action: () => openModal("FinTec Documentation", `
DOCUMENTATION INDEX

Getting Started
• Sign Up & Setup
• Initial Configuration
• User Management
• Workspace Settings

Features
• Dashboard Overview
• Analytics & Reports
• Predictions & Forecasting
• Business Hub Tools
• Integrations

API
• REST API Reference
• Authentication
• Rate Limiting
• Webhooks
• Code Examples

Troubleshooting
• Common Issues
• FAQ
• Error Codes
• Support Contact

Full Docs: https://docs.fintec.com
          `)
        },
        { 
          name: "API Reference", 
          action: () => openModal("API Reference", `
FinTec REST API v1.0

BASE URL: https://api.fintec.com/v1

Authentication:
• API Key: X-API-Key header
• OAuth 2.0: Bearer token

Main Endpoints:

/dashboard/metrics - GET
  Get financial metrics

/employees - GET, POST, PUT, DELETE
  Manage employees

/transactions - GET, POST
  Handle transactions

/analytics/expenses - GET
  Get expense analytics

/predictions/forecast - GET
  Get financial forecasts

/income/streams - GET, POST
  Manage income sources

Rate Limit: 1000 requests/hour

Full API Docs: https://api.fintec.com/docs
          `)
        },
        { 
          name: "Tutorials", 
          action: () => onNavigate("tutorials"),
          info: "Video tutorials and guides"
        },
        { 
          name: "Community", 
          action: () => openModal("Community Forum", `
Join the FinTec Community

Active Members: 5,000+
Daily Active Users: 1,200+

Categories:
• General Discussion
• Feature Requests
• Tips & Tricks
• Success Stories
• Troubleshooting

Popular Topics This Month:
1. "Best Practices for Payroll" - 234 replies
2. "API Integration Guide" - 189 replies
3. "Budget Planning Tips" - 156 replies
4. "Year-End Financial Review" - 142 replies
5. "Customer Success Stories" - 187 replies

Forum Rules:
• Be respectful
• No spam
• Search before posting
• Follow guidelines

Join: https://community.fintec.com
          `)
        },
        { 
          name: "Webinars", 
          action: () => openModal("Upcoming Webinars", `
Webinar Schedule:

JANUARY 2025

Wed, Jan 8 @ 2:00 PM PT
"Financial Forecasting with AI"
Speaker: Dr. Sarah Chen
Register: webinars.fintec.com

Thu, Jan 15 @ 1:00 PM PT
"Payroll Best Practices"
Speaker: Mike Johnson
Register: webinars.fintec.com

Wed, Jan 22 @ 2:00 PM PT
"Scaling Your Business Finances"
Speaker: Lisa Rodriguez
Register: webinars.fintec.com

Thu, Jan 29 @ 1:00 PM PT
"Advanced Analytics Deep Dive"
Speaker: James Wilson
Register: webinars.fintec.com

All webinars are FREE for FinTec users.
Recordings available 24 hours after live event.
          `)
        },
        { 
          name: "Help Center", 
          action: () => openModal("Help Center", `
FinTec Help Center

Search 2,000+ articles

Popular Topics:
• Getting Started
• Account Management
• Billing & Subscriptions
• Security & Privacy
• Integrations
• Troubleshooting

Knowledge Base:
• How to add employees
• Processing payroll
• Creating invoices
• Running reports
• Managing budgets
• API integration

Video Tutorials:
• Dashboard walkthrough
• Analytics guide
• Security setup
• Integration setup

Contact Support:
Email: support@fintec.com
Chat: Available 9AM-6PM PT
Phone: +1 (555) 123-4567

Help Center: https://help.fintec.com
          `)
        },
      ],
    },
    {
      title: "Legal",
      links: [
        { 
          name: "Privacy Policy", 
          action: () => openModal("Privacy Policy", `
FINTEC PRIVACY POLICY
Last Updated: December 28, 2024

1. DATA WE COLLECT
• Account information (name, email, phone)
• Financial data (transactions, employees, income)
• Usage data (page views, clicks, login times)
• Technical data (IP address, browser, device)

2. HOW WE USE DATA
• Provide and improve services
• Send updates and notifications
• Comply with legal obligations
• Analyze usage patterns
• Prevent fraud

3. DATA PROTECTION
• AES-256 encryption for data at rest
• TLS 1.3 for data in transit
• Regular security audits
• GDPR and CCPA compliant
• No third-party data sharing without consent

4. USER RIGHTS
• Access your data
• Request deletion
• Opt-out of marketing
• Data portability
• Restrict processing

5. COOKIES
• Essential: Required for functionality
• Analytics: Google Analytics
• Marketing: Retargeting (optional)
• You can disable cookies anytime

6. CONTACT US
Privacy Team: privacy@fintec.com

Full Policy: https://fintec.com/privacy
          `)
        },
        { 
          name: "Terms of Service", 
          action: () => openModal("Terms of Service", `
FINTEC TERMS OF SERVICE
Last Updated: December 28, 2024

1. AGREEMENT TO TERMS
By accessing FinTec, you agree to these terms.
If you disagree, do not use the service.

2. USE LICENSE
You have a limited, non-exclusive license to:
• Use the platform for business purposes
• Access features included in your plan
• Store and manage financial data

3. PROHIBITED USES
You may NOT:
• Violate laws or regulations
• Infringe on intellectual property
• Attempt to hack or breach security
• Share account credentials
• Reverse engineer the platform
• Resell or redistribute services

4. PAYMENTS & BILLING
• Billing occurs monthly on signup date
• Cancellation effective end of billing cycle
• No refunds for partial months
• Price changes with 30 days notice

5. LIMITATION OF LIABILITY
FinTec is provided "as-is" without warranties.
Maximum liability: Amount paid in last 12 months.

6. INTELLECTUAL PROPERTY
• You own your data
• FinTec owns all platform IP
• Limited license to use platform

7. TERMINATION
• Either party can terminate anytime
• Upon termination, data retention per policy
• Immediate loss of access

8. GOVERNING LAW
These terms governed by California law.

Full Terms: https://fintec.com/terms
          `)
        },
        { 
          name: "Cookie Policy", 
          action: () => openModal("Cookie Policy", `
FINTEC COOKIE POLICY
Last Updated: December 28, 2024

WHAT ARE COOKIES?
Cookies are small files stored on your device that remember information about your visit.

COOKIES WE USE

Essential Cookies (Required)
• Session management
• Security & fraud prevention
• Preference storage
• CSRF protection

Analytics Cookies (Optional)
• Google Analytics
• Session recording
• Heatmap tracking
• Usage statistics

Marketing Cookies (Optional)
• Remarketing (Facebook, Google)
• Conversion tracking
• Email list building

Social Media Cookies (Optional)
• Social media integration
• Share functionality

MANAGING COOKIES
You can control cookies through:
• Browser settings
• Our cookie consent banner
• Privacy settings in account

COOKIE DURATION
• Session cookies: Deleted when you close browser
• Persistent cookies: Up to 2 years
• Analytics: 26 months

THIRD PARTIES
We use cookies from:
• Google Analytics
• Stripe
• Slack
• Hotjar

Learn More: https://fintec.com/cookies
          `)
        },
        { 
          name: "GDPR Compliance", 
          action: () => openModal("GDPR Compliance", `
FINTEC GDPR COMPLIANCE

EU GDPR ARTICLE 13 DISCLOSURES

LEGAL BASIS FOR PROCESSING
• Contractual: Necessary to perform services
• Legitimate Interest: Improving services
• Consent: Marketing communications
• Legal Obligation: Tax/regulatory compliance

DATA SUBJECT RIGHTS
✓ Right to access
✓ Right to correction
✓ Right to erasure ("right to be forgotten")
✓ Right to restrict processing
✓ Right to data portability
✓ Right to object
✓ Right to lodge complaint with ICO

INTERNATIONAL TRANSFERS
Data transfers protected by:
• Standard Contractual Clauses (SCCs)
• UK Adequacy Decisions
• Privacy Shield-like mechanisms

DATA PROTECTION OFFICER
Email: dpo@fintec.com

GDPR REQUESTS
Submit requests at: https://fintec.com/gdpr
We respond within 30 days.

PRIVACY IMPACT ASSESSMENTS
Completed for all data processing activities.

PROCESSOR AGREEMENTS
Data Processing Agreements available for enterprise customers.

DATA BREACH NOTIFICATION
We notify users within 72 hours of breach discovery.

COMPLIANCE CERTIFICATIONS
• ISO 27001
• SOC 2 Type II
• GDPR Certified

Full GDPR Info: https://fintec.com/gdpr
          `)
        },
        { 
          name: "Security Policy", 
          action: () => openModal("Security Policy", `
FINTEC SECURITY POLICY

SECURITY INFRASTRUCTURE
• AWS cloud infrastructure (SOC 2 certified)
• Multi-region redundancy
• 99.99% uptime SLA
• Auto-scaling with load balancing

ENCRYPTION
• AES-256 encryption at rest
• TLS 1.3 in transit
• End-to-end encryption for sensitive data
• Key rotation every 90 days

AUTHENTICATION & ACCESS
• Multi-factor authentication (MFA)
• Single sign-on (SSO) for enterprise
• Role-based access control (RBAC)
• Session management with timeouts

INFRASTRUCTURE SECURITY
• Web application firewall (WAF)
• DDoS protection
• Intrusion detection system (IDS)
• Regular vulnerability scans

COMPLIANCE & CERTIFICATIONS
• SOC 2 Type II
• ISO 27001
• GDPR compliant
• HIPAA compliant
• PCI-DSS compliant

INCIDENT RESPONSE
• 24/7 security monitoring
• Automated threat detection
• Incident response team
• Post-incident reviews

SECURITY AUDITS
• Quarterly penetration testing
• Annual security assessments
• Code security reviews
• Dependency scanning

SECURE DEVELOPMENT
• Secure coding practices
• OWASP top 10 compliance
• Regular staff training
• Security-first culture

BUG BOUNTY PROGRAM
Report security issues: security@fintec.com
We reward responsible disclosure.

Full Security Details: https://fintec.com/security
          `)
        },
        { 
          name: "Sitemap", 
          action: () => openModal("Sitemap", `
FINTEC WEBSITE SITEMAP

Main Pages
• /home - Homepage
• /features - Features overview
• /pricing - Pricing plans
• /about - About FinTec
• /contact - Contact page

Product Pages
• /product/dashboard - Dashboard
• /product/analytics - Analytics
• /product/predictions - Predictions
• /product/business-hub - Business Hub
• /product/security - Security

Resources
• /docs - Documentation
• /api - API Reference
• /tutorials - Video Tutorials
• /blog - Blog
• /help - Help Center
• /community - Community Forum
• /webinars - Webinars

Legal
• /privacy - Privacy Policy
• /terms - Terms of Service
• /cookies - Cookie Policy
• /gdpr - GDPR Compliance
• /security - Security Policy

Support
• /support - Support Portal
• /status - System Status
• /faq - FAQ

Full Sitemap: https://fintec.com/sitemap.xml
          `)
        },
      ],
    },
  ];

  const socialLinks = [
    { icon: "f", name: "Facebook", href: "https://facebook.com/fintec" },
    { icon: "𝕏", name: "Twitter", href: "https://twitter.com/fintec" },
    { icon: "in", name: "LinkedIn", href: "https://linkedin.com/company/fintec" },
    { icon: "▶", name: "YouTube", href: "https://youtube.com/@fintec" },
    { icon: "📷", name: "Instagram", href: "https://instagram.com/fintec" },
  ];

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "support@fintec.com",
      action: () => window.location.href = "mailto:support@fintec.com",
    },
    {
      icon: "📞",
      title: "Phone",
      value: "+1 (555) 123-4567",
      action: () => window.location.href = "tel:+15551234567",
    },
    {
      icon: "📍",
      title: "Address",
      value: "San Francisco, CA 94105",
      action: () => window.open("https://maps.google.com/?q=San+Francisco+CA+94105", "_blank"),
    },
  ];

  const certifications = [
    { name: "SOC 2", icon: "🔐" },
    { name: "ISO 27001", icon: "✓" },
    { name: "GDPR", icon: "📋" },
    { name: "PCI-DSS", icon: "💳" },
    { name: "HIPAA", icon: "🏥" },
  ];

  return (
    <>
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">{modalContent.title}</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-white text-2xl hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-all"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <pre className="text-gray-700 text-sm whitespace-pre-wrap font-sans">
                {modalContent.content}
              </pre>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-gray-900 text-gray-300 mt-20">
        {/* Top Section - Contact & Social */}
        <div className="border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Logo & Description */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">💰</span>
                  <h3 className="text-2xl font-bold text-white">FinTec</h3>
                </div>
                <p className="text-gray-400 text-sm mb-6">
                  Transform your financial operations with AI-powered analytics,
                  intelligent predictions, and comprehensive business management tools.
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center transition-all hover:bg-blue-600 hover:scale-110"
                      title={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 gap-4 md:col-span-2">
                {contactInfo.map((info, idx) => (
                  <button
                    key={idx}
                    onClick={info.action}
                    className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-all text-left hover:translate-x-1"
                  >
                    <span className="text-xl">{info.icon}</span>
                    <div>
                      <p className="text-xs text-gray-500">{info.title}</p>
                      <p className="text-sm font-semibold text-white">{info.value}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6">
              <h4 className="text-lg font-bold text-white mb-2">📬 Stay Updated</h4>
              <p className="text-gray-100 text-sm mb-4">
                Get the latest updates on financial insights and new features delivered to your inbox.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none"
                />
                <button onClick={() => alert("Thank you for subscribing!")} className="px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all cursor-pointer">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {footerSections.map((section, idx) => (
              <div key={idx}>
                <h4 className="text-white font-bold mb-4">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx} className="group">
                      <button
                        onClick={link.action}
                        className="text-gray-400 hover:text-white transition-all hover:translate-x-1 cursor-pointer text-left w-full"
                        title={link.info}
                      >
                        → {link.name}
                      </button>
                      <p className="text-xs text-gray-500 mt-1 group-hover:text-gray-400">{link.info}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 py-8 border-t border-b border-gray-800">
            <div className="text-center">
              <p className="text-3xl font-bold text-gold mb-2">10K+</p>
              <p className="text-gray-400 text-sm">Active Users</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-2">$2.5B+</p>
              <p className="text-gray-400 text-sm">Transactions Processed</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-2">50+</p>
              <p className="text-gray-400 text-sm">Enterprise Clients</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white mb-2">99.9%</p>
              <p className="text-gray-400 text-sm">Uptime Guarantee</p>
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-8">
            <h4 className="text-white font-bold mb-4">🏆 Certifications & Compliance</h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {certifications.map((cert, idx) => (
                <div key={idx} className="p-3 bg-gray-800 rounded-lg text-center hover:bg-gray-700 transition-all cursor-pointer" title={cert.name}>
                  <p className="text-xl mb-1">{cert.icon}</p>
                  <p className="text-xs text-gray-400">{cert.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="text-gray-400 text-sm">
                  © {currentYear} FinTec, Inc. All rights reserved.
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  Empowering businesses with intelligent financial solutions.
                </p>
              </div>

              <div className="flex gap-6 text-sm text-gray-400">
                <button onClick={() => alert("Status: All systems operational ✓")} className="hover:text-white transition-all cursor-pointer">
                  Status Page
                </button>
                <span className="text-gray-700">•</span>
                <button onClick={() => alert("System Status: 99.9% Uptime")} className="hover:text-white transition-all cursor-pointer">
                  System Status
                </button>
                <span className="text-gray-700">•</span>
                <button onClick={() => alert("Accessibility: WCAG 2.1 AA Compliant")} className="hover:text-white transition-all cursor-pointer">
                  Accessibility
                </button>
                <span className="text-gray-700">•</span>
                <button onClick={() => alert("Bug Bounty: security@fintec.com")} className="hover:text-white transition-all cursor-pointer">
                  Bug Bounty
                </button>
              </div>
            </div>

            {/* Version Info */}
            <div className="text-center text-xs text-gray-600 mt-6 pt-6 border-t border-gray-800">
              <p>FinTec v1.0.0 | Last Updated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
