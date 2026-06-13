import { CustomCursor } from "@/components/custom-cursor";
import { PortfolioClient } from "@/components/portfolio-client";

export default function Home() {
  return (
    <div className="site-wrap">
      <div className="grain-overlay" />
      <CustomCursor />
      <PortfolioClient />
    </div>
  );
}
