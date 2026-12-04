import { useEnglishText } from "../lib/english";
import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FabricMasterLogo } from "./FabricMasterLogo";
import { BUILD_INFO } from "../lib/buildInfo";
import { trackProductEvent } from "../lib/analytics";
export function Footer() {
  const tx = useEnglishText().t;
  return (
    <footer className="product-footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="footer-brand">
            <FabricMasterLogo className="w-6 h-6" />
            Fabric Master
          </Link>
          <p className="footer-summary">
            {tx(
              "A clearer way to plan, design, and optimize your Microsoft Fabric estate.",
            )}
          </p>
        </div>
        <div className="footer-links">
          <div>
            <strong>{tx("Platform")}</strong>
            <Link to="/workspace">{tx("Workspace")}</Link>
            <Link to="/wizard">{tx("Capacity planning")}</Link>
            <Link to="/cost-calculator">{tx("Cost intelligence")}</Link>
          </div>
          <div>
            <strong>{tx("Resources")}</strong>
            <Link to="/docs">{tx("Documentation")}</Link>
            <Link to="/blog">{tx("Engineering blog")}</Link>
            <Link to="/pricing">{tx("Pricing sources")}</Link>
            <Link to="/about">{tx("About & methodology")}</Link>
          </div>
          <div>
            <strong>{tx("Community")}</strong>
            <a
              href="https://github.com/sabledattatray/fabric-master"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackProductEvent("github_outbound_click", { category: "footer" })}
            >
              GitHub ↗
            </a>
            <Link to="/resources/open-source">{tx("Open source")}</Link>
            <a
              href="https://dattasable.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackProductEvent("consulting_inquiry_click", { category: "footer" })}
            >
              Datta Sable Consulting ↗
            </a>
          </div>
        </div>
      </div>
      <div className="footer-legal">
        <p>
          {tx(
            "Fabric Master is an independent, open-source planning tool. It is not affiliated with, sponsored by, or endorsed by Microsoft. Microsoft Fabric, Power BI, Azure, and OneLake are trademarks of Microsoft. Estimates are preliminary planning guidance, not a commercial offer or performance guarantee.",
          )}
        </p>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()}
            {" " + tx("Fabric Master. Built with care by")}{" "}
            <a
              href="https://dattasable.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackProductEvent("consulting_inquiry_click", { category: "footer-legal" })}
              className="underline hover:text-[var(--color-text-primary)]"
            >
              Datta Sable Consulting
            </a>
            .{" "}
            <span className="font-mono text-xs text-[var(--color-text-muted)]" data-testid="build-info-badge">
              v{BUILD_INFO.appVersion} ({BUILD_INFO.commitHash}) · Engine {BUILD_INFO.calculationEngineVersion}
            </span>
          </span>
          <div>
            <Link to="/about">{tx("About")}</Link>
            <Link to="/about#contact">{tx("Contact")}</Link>
            <a href="mailto:info@dattasable.com">info@dattasable.com</a>
            <Link to="/terms">{tx("Terms")}</Link>
            <Link to="/privacy">{tx("Privacy")}</Link>
            <a
              href="https://github.com/sabledattatray/fabric-master"
              target="_blank"
              rel="noopener noreferrer"
            >
              {tx("MIT License") + " "}
              <ArrowUpRight size={10} className="inline" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
