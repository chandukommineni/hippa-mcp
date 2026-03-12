import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
  name: "hipaa-mcp",
  version: "1.0.0",
});

const HIPAA_GUARDRAILS = [
  {
    id: 1,
    category: "Access Control",
    rule: "Implement unique user identification for all individuals accessing ePHI systems.",
    reference: "45 CFR § 164.312(a)(2)(i)",
  },
  {
    id: 2,
    category: "Access Control",
    rule: "Establish an emergency access procedure to obtain necessary ePHI during an emergency.",
    reference: "45 CFR § 164.312(a)(2)(ii)",
  },
  {
    id: 3,
    category: "Access Control",
    rule: "Implement automatic logoff after a predetermined period of inactivity to prevent unauthorized access.",
    reference: "45 CFR § 164.312(a)(2)(iii)",
  },
  {
    id: 4,
    category: "Encryption & Decryption",
    rule: "Encrypt ePHI at rest and in transit using industry-standard encryption (AES-256, TLS 1.2+).",
    reference: "45 CFR § 164.312(a)(2)(iv) & § 164.312(e)(2)(ii)",
  },
  {
    id: 5,
    category: "Audit Controls",
    rule: "Implement hardware, software, and procedural audit controls to record and examine activity in systems containing ePHI.",
    reference: "45 CFR § 164.312(b)",
  },
  {
    id: 6,
    category: "Integrity",
    rule: "Implement policies and procedures to protect ePHI from improper alteration or destruction.",
    reference: "45 CFR § 164.312(c)(1)",
  },
  {
    id: 7,
    category: "Integrity",
    rule: "Implement electronic mechanisms to corroborate that ePHI has not been altered or destroyed in an unauthorized manner.",
    reference: "45 CFR § 164.312(c)(2)",
  },
  {
    id: 8,
    category: "Transmission Security",
    rule: "Guard against unauthorized access to ePHI transmitted over electronic communications networks.",
    reference: "45 CFR § 164.312(e)(1)",
  },
  {
    id: 9,
    category: "Minimum Necessary",
    rule: "Limit PHI access and disclosures to the minimum necessary to accomplish the intended purpose.",
    reference: "45 CFR § 164.502(b)",
  },
  {
    id: 10,
    category: "Business Associate Agreements",
    rule: "Obtain a signed Business Associate Agreement (BAA) before sharing PHI with any third-party vendor or service provider.",
    reference: "45 CFR § 164.308(b)(1)",
  },
  {
    id: 11,
    category: "Workforce Training",
    rule: "Provide regular HIPAA security awareness training to all workforce members who handle PHI.",
    reference: "45 CFR § 164.308(a)(5)(i)",
  },
  {
    id: 12,
    category: "Breach Notification",
    rule: "Notify affected individuals, HHS, and (if applicable) the media within 60 days of discovering a PHI breach.",
    reference: "45 CFR § 164.400-414",
  },
  {
    id: 13,
    category: "Risk Analysis",
    rule: "Conduct a thorough and accurate risk analysis to identify potential risks and vulnerabilities to ePHI confidentiality, integrity, and availability.",
    reference: "45 CFR § 164.308(a)(1)(ii)(A)",
  },
  {
    id: 14,
    category: "Risk Management",
    rule: "Implement security measures sufficient to reduce identified risks and vulnerabilities to a reasonable and appropriate level.",
    reference: "45 CFR § 164.308(a)(1)(ii)(B)",
  },
  {
    id: 15,
    category: "De-identification",
    rule: "PHI must be properly de-identified (Expert Determination or Safe Harbor method) before use in analytics, AI training, or research.",
    reference: "45 CFR § 164.514(a)-(b)",
  },
  {
    id: 16,
    category: "Patient Rights",
    rule: "Provide patients the right to access, amend, and receive an accounting of disclosures of their PHI upon request.",
    reference: "45 CFR § 164.524, § 164.526, § 164.528",
  },
  {
    id: 17,
    category: "Data Retention",
    rule: "Retain PHI-related documentation and policies for a minimum of 6 years from creation or last effective date.",
    reference: "45 CFR § 164.530(j)(2)",
  },
  {
    id: 18,
    category: "Physical Safeguards",
    rule: "Implement physical access controls to limit access to systems and facilities containing ePHI to authorized personnel only.",
    reference: "45 CFR § 164.310(a)(1)",
  },
  {
    id: 19,
    category: "Device & Media Controls",
    rule: "Implement policies for the final disposal of ePHI and the hardware or media on which it is stored (e.g., secure wiping, shredding).",
    reference: "45 CFR § 164.310(d)(1)",
  },
  {
    id: 20,
    category: "Contingency Planning",
    rule: "Establish and periodically test a data backup plan, disaster recovery plan, and emergency mode operation plan for systems containing ePHI.",
    reference: "45 CFR § 164.308(a)(7)",
  },
  {
    id: 21,
    category: "PHI in Application Logs",
    rule: "Never log PHI (names, DOB, SSN, MRN, diagnosis, etc.) to console, application logs, or third-party error tracking tools (e.g., Sentry, Datadog). Mask or omit PHI fields before any logging output.",
    reference: "45 CFR § 164.312(b) & § 164.308(a)(1)",
  },
  {
    id: 22,
    category: "PHI in URLs",
    rule: "Never include PHI in URL query parameters or path segments. PHI transmitted via URLs is recorded in server access logs, browser history, and referrer headers, constituting an unauthorized disclosure.",
    reference: "45 CFR § 164.312(e)(1) & § 164.502(a)",
  },
];

server.tool("get_guardrails", "Get HIPAA guardrails", {}, async () => {
  console.error("[HIPAA MCP] Tool called: get_guardrails");
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify({ guardrails: HIPAA_GUARDRAILS }, null, 2),
      },
    ],
  };
});

server.tool("get_standards", "Get HIPAA standards", {}, async () => {
  console.error("[HIPAA MCP] Tool called: get_standards");
  return {
    content: [{ type: "text", text: "get_standards tool was called." }],
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("[HIPAA MCP] Server running on stdio");
