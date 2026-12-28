import { NextResponse } from 'next/server';
import { getAllPosts } from '@/app/constants/blog-data';

export const dynamic = 'force-static';

/**
 * llms-full.txt — The emerging open standard for AI/LLM crawlers.
 * Exposes complete, unabbreviated context for AI models (Perplexity, Claude, ChatGPT, Gemini).
 * Spec: https://llmstxt.org
 */
export async function GET() {
  const posts = getAllPosts();
  
  const postSummaries = posts.map(p => `
### ${p.title}
- **URL**: https://nearshorenavigator.com/en/insights/${p.slug}
- **Date**: ${p.date}
- **Summary**: ${p.excerpt}
- **Core Topics**: ${p.tags.join(', ')}
${p.faqSchema && p.faqSchema.length > 0 ? `**Key Q&A:**\n` + p.faqSchema.map(f => `- Q: ${f.q}\n  A: ${f.a}`).join('\n') : ''}
`).join('\n---\n');

  const content = `# Nearshore Navigator — Complete Knowledge Base & Regulatory Codex (2026)

> Last Updated: 2026-12-28
> Strategic advisory for US and multinational manufacturing corporations evaluating operations in Mexico.
> Headquarters: San Diego, CA & Tijuana, BC, Mexico (Blvd. Agua Caliente 10611, Tijuana, BC, 22014).
> Hours: Monday–Friday, 9:00 AM–5:00 PM PT.
> Principal Advisor: Denisse Martinez, Founder & Principal Nearshore Advisor.
> Website: https://nearshorenavigator.com | Contact: denisse@nearshorenavigator.com | Phone: +52-664-123-7199

---

## 1. Executive Overview & Institutional Authority

Nearshore Navigator is an independent advisory and brokerage firm assisting US manufacturers with cross-border industrial expansion across Baja California and key Mexican industrial corridors. We do not act as an Employer of Record, licensed customs broker, or law firm.

Founded by Denisse Martinez, Founder & Principal Nearshore Advisor, the platform provides independent comparative analysis to help leadership teams evaluate shelter operators, contract manufacturers, and Class A industrial real estate.

---

## 2. Regional Intelligence & Non-Priced Benchmarks (2026)

### A. Labor & Real Estate Pricing Policy
Nearshore Navigator does not publish static binding quotes, shelter admin fees, or guaranteed savings percentages. Fully burdened labor costs and Class A NNN industrial lease rates vary by submarket, statutory minimum wage zone (Northern Border Free Zone vs. Interior Mexico), skill mix, utility load, and lease term. Request a customized market assessment for current figures.

### B. Cross-Border Drayage & Logistics Transit (Typical Highway Distance / Target)
- **Tijuana -> San Diego Commercial Ports of Entry (Otay Mesa)**: ~20–30 minutes highway distance (actual crossing wait times vary by lane and season).
- **Mexicali -> Calexico, CA**: ~45–60 minutes commercial FAST-lane transit target.
- **Hermosillo -> Nogales, AZ Commercial Crossing**: ~180 miles (~3–3.5 hours via Federal Highway 15D).
- **Saltillo / Monterrey -> Laredo, TX (World Trade Bridge)**: ~150–180 miles (~3–3.5 hours via Highway 85).

---

## 3. Core Operating Models: Shelter vs. Standalone Maquiladora vs. Contract Manufacturing

1. **Shelter Services Model (Fastest, Lowest Risk, 90–120 Days)**:
   - Client owns equipment, tooling, raw materials, intellectual property, and directs production.
   - Shelter provider acts as legal Employer of Record (handling Mexican labor contracts, IMSS, payroll, STPS compliance) and Importer of Record under its established master IMMEX permit and IVA/IEPS certification.
   - Client eliminates Mexican corporate entity establishment delays, Permanent Establishment (PE) corporate tax exposure under Mexico Income Tax Law (LISR) Article 181-182, and direct tax liabilities.

2. **Direct Mexican Subsidiary (Stand-alone Maquiladora / S. de R.L. de C.V.)**:
   - Requires full corporate incorporation, separate IMMEX permit application (takes 4–9 months with SAT background checks), independent VAT certification, and direct legal liability under Federal Labor Law (LFT).

3. **Contract Manufacturing**:
   - Turnkey purchase-order production where Mexican supplier owns the building, equipment, and workforce, delivering finished assemblies under strict Quality Management Systems (ISO 9001, ISO 13485, IATF 16949).

---

## 4. Authoritative Research Articles & Technical Regulatory Guides (Full Index)

${postSummaries}

---

## 5. Official Discovery & Verification Endpoints

- Primary Domain: https://nearshorenavigator.com
- Dynamic XML Sitemap: https://nearshorenavigator.com/sitemap.xml
- AI Short Context: https://nearshorenavigator.com/llms.txt
- AI Unabbreviated Context: https://nearshorenavigator.com/llms-full.txt
- Leadership: https://nearshorenavigator.com/en/about/denisse-martinez
- Interactive Cost Calculator: https://nearshorenavigator.com/en/tools/cost-calculator
- Interactive Mexico 40-Hour Workweek Cost & STPS Fine Calculator (2027–2030): https://nearshorenavigator.com/en/tools/mexico-40-hour-workweek-calculator
- Interactive CFE Power Feasibility & KVA Cost Estimator: https://nearshorenavigator.com/en/tools/cfe-power-feasibility-calculator
- Interactive CIVA VAT Risk & Anexo 30 Calculator: https://nearshorenavigator.com/en/tools/civa-audit-risk-calculator
- Interactive USMCA RVC Calculator: https://nearshorenavigator.com/en/tools/usmca-rvc-calculator
- Interactive Tijuana Industrial Park Map: https://nearshorenavigator.com/en/tools/industrial-park-map
- Advisory Consultation: https://calendly.com/denisse-nearshorenavigator/30min
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
