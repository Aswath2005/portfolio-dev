import PortfolioClient from "./portfolio-client";

export default function Home() {
  return <PortfolioClient year={new Date().getFullYear()} />;
}
