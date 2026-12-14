import GuidanceShell from "./GuidanceShell.jsx";

const LINKS = {
  trademap: "https://www.trademap.org/",
  trademapFaq: "https://www.trademap.org/stFAQ.aspx",
  comtrade: "https://comtradeplus.un.org/",
  comtradePolicy: "https://uncomtrade.org/docs/policy-on-use-and-re-dissemination/",
  hhi: "https://www.justice.gov/atr/herfindahl-hirschman-index",
  unctad: "https://unctad.org/system/files/official-document/ditcmisc2023d1_en_0.pdf",
};

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function AboutPage() {
  return (
    <GuidanceShell footer="Sources: ITC Trade Map and United Nations Comtrade annual merchandise trade data.">
      <div className="page about-page">
        <header className="about-heading">
          <h1>ATO Electric Vehicle International Trade Atlas</h1>
        </header>

        <article className="about-panel">
          <section>
            <h2>Overview</h2>
            <p>
              The ATO Electric Vehicle International Trade Atlas (EVITA) brings together two
              complementary views of international merchandise trade. The EVITA tool examines
              trade reported by Asia-Pacific economies with partners worldwide. It presents
              global trade across five stages, from extraction through electric vehicles and
              their destination markets.
            </p>
            <p>
              The tool can be used to identify major trading economies, compare bilateral
              relationships, review changes over time and examine how concentrated trade is
              among suppliers or destinations.
            </p>
          </section>

          <section>
            <h2>Scope and Limitations</h2>
            <p>
              EVITA covers sixty detailed Harmonized System product codes and 52 Asia-Pacific
              reporting economies. Annual data are available from 2001 to 2025 where reported.
              Coverage differs by product, economy, and year, and 2025 remains incomplete.
            </p>
            <p>
              The trade flow values are drawn from ITC Trade Map and presented in current US
              dollars. A direct observation comes from the selected reporting economy. A mirror
              estimate is reconstructed from partner reports when a direct observation is
              unavailable. Importer-reported and exporter-reported views remain separate and
              may differ because of valuation, timing, partner attribution, transshipment, and
              reporting practices. Missing observations are not zero.
            </p>
            <p>
              Headline totals, rankings, concentration measures, and trends use the full
              validated data available for the selected products and years. The map and table
              show up to the one hundred largest bilateral routes. The bilateral-trade Sankey
              retains the full reported value by combining smaller relationships under “Other
              economies.”
            </p>
            <p>
              Supplier or destination concentration is measured with the Herfindahl–Hirschman
              Index (HHI). Higher values indicate that trade is concentrated among fewer
              partners. HHI should be considered alongside the underlying trade relationships
              and is not a complete measure of supply-chain risk.
            </p>
            <p>
              Product coverage follows the detailed HS6 codes listed in the selector. Some
              codes cover goods with different technologies or uses, while some specialized
              products cannot be isolated precisely within the Harmonized System. While the
              tool focuses on EVs, other products relevant to vehicles in general were included
              to provide more comprehensive insights.
            </p>
          </section>

          <section>
            <h2>Disclaimer</h2>
            <p>
              This tool is intended for research, analysis, and knowledge sharing. It is not an
              official publication of ITC or the United Nations and does not replace the source
              databases, national trade statistics, or applicable metadata. Users should
              consult the original sources for official figures and definitions.
            </p>
            <p>
              The tool should not be treated as an ITC, United Nations, ADB, FCDO, CCG, or ATO
              database, nor as a substitute for original documents, official statistical
              releases, or provider-reported records.
            </p>
          </section>

          <section>
            <h2>Acknowledgements</h2>
            <p>
              EVITA was developed with support from ADB's TA-6763 REG: Accelerating Innovation
              in Transport, under the Pathways for Decarbonization of the Transport Sector
              project. The project is funded by the Foreign, Commonwealth &amp; Development
              Office (FCDO) and implemented by ADB in coordination with the Climate Compatible
              Growth (CCG) programme.
            </p>
            <p>
              The tool also builds on and complements the work of the Asian Transport
              Observatory by facilitating the exploration, analysis, and visualization of
              electric vehicle trade flows, helping users better understand evolving trade
              patterns, market dynamics, and regional connectivity in the transition towards
              electric mobility across Asia and the Pacific.
            </p>
            <p>
              The Asian Transport Observatory developed the tool.
            </p>
          </section>

          <section>
            <h2>Sources</h2>
            <p>
              The Trade Flow Explorer view uses annual data from <ExternalLink href={LINKS.trademap}>ITC Trade Map</ExternalLink>. Its <ExternalLink href={LINKS.trademapFaq}>frequently asked questions</ExternalLink> explain direct and mirror data and the underlying sources.
            </p>
            <p>
              The EV Value Chain view uses the <ExternalLink href={LINKS.comtrade}>UN Comtrade database</ExternalLink> and is subject to the <ExternalLink href={LINKS.comtradePolicy}>UN Comtrade policy on use and re-dissemination</ExternalLink>.
            </p>
            <p>
              The concentration bands refer to the <ExternalLink href={LINKS.hhi}>U.S. Department of Justice explanation of HHI</ExternalLink>.
            </p>
            <p>
              The EV value-chain presentation adapts the method described in UNCTAD’s <ExternalLink href={LINKS.unctad}><em>Technical note on critical minerals</em></ExternalLink>.
            </p>
          </section>
        </article>
      </div>
    </GuidanceShell>
  );
}
