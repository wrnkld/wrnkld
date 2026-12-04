import { DetailLayout } from "@/components/DetailLayout";

import taniumAssetVendor from "@/assets/tanium/tanium-asset-vendor.png";
import taniumDiscoverInterfaces from "@/assets/tanium/tanium-discover-interfaces.png";
import taniumThreatAlerts from "@/assets/tanium/tanium-threat-alerts.png";
import taniumThreatDocuments from "@/assets/tanium/tanium-threat-documents.png";
import taniumAssuranceFindings from "@/assets/tanium/tanium-assurance-findings.png";
import taniumEnforceOverview from "@/assets/tanium/tanium-enforce-overview.png";
import taniumNavigationViews from "@/assets/tanium/tanium-navigation-views.png";

import taniumNavigation from "@/assets/tanium/tanium-navigation.mp4";
import taniumAssurance from "@/assets/tanium/tanium-assurance.mp4";
import taniumDiscover from "@/assets/tanium/tanium-discover.mp4";
import taniumEnforce from "@/assets/tanium/tanium-enforce.mp4";

export default function Tanium() {
  return (
    <DetailLayout title="Tanium" editorial>
      <p className="lead">
        Tanium is a unified endpoint management and cybersecurity platform used by some of the world's biggest organizations to manage, secure, and respond across millions of devices in real time. I worked on the product during a period of rapid growth and sustained pressure.
      </p>

      <h2 className="font-display text-2xl font-medium text-foreground">Challenge</h2>
      <p className="font-body text-base text-muted-foreground leading-relaxed">
        Supported multiple products through a period of rapid growth, tight timelines, and high-stakes enterprise security work.
      </p>

      <div className="full-bleed">
        <video src={taniumNavigation} poster={taniumNavigationViews} autoPlay loop muted playsInline className="w-full h-auto border border-border/40" />
      </div>

      <h2 className="font-display text-2xl font-medium text-foreground">Reinvent</h2>
      <p className="font-body text-base text-muted-foreground leading-relaxed">
        Redesigned three flagship products—Discover, Asset, and Threat Response—simplifying dense interfaces, tightening information architecture, and speeding up core security workflows.
      </p>

      <div className="full-bleed grid grid-cols-1 md:grid-cols-2 gap-4">
        <img src={taniumThreatAlerts} alt="Tanium Threat Response alerts" className="w-full h-auto border border-border/40" />
        <img src={taniumThreatDocuments} alt="Tanium Threat Response documents" className="w-full h-auto border border-border/40" />
      </div>

      <div className="full-bleed">
        <video src={taniumDiscover} poster={taniumDiscoverInterfaces} autoPlay loop muted playsInline className="w-full h-auto border border-border/40" />
      </div>

      <div className="full-bleed">
        <img src={taniumAssetVendor} alt="Tanium Asset vendor view" className="w-full h-auto border border-border/40" />
      </div>

      <h2 className="font-display text-2xl font-medium text-foreground">Ship</h2>
      <p className="font-body text-base text-muted-foreground leading-relaxed">
        Built and shipped two entirely new products from scratch: Assurance, focused on MITRE ATT&CK visibility, and Enforce, designed for policy enforcement at enterprise scale.
      </p>

      <div className="full-bleed">
        <video src={taniumAssurance} poster={taniumAssuranceFindings} autoPlay loop muted playsInline className="w-full h-auto border border-border/40" />
      </div>

      <div className="full-bleed">
        <video src={taniumEnforce} poster={taniumEnforceOverview} autoPlay loop muted playsInline className="w-full h-auto border border-border/40" />
      </div>
    </DetailLayout>
  );
}
