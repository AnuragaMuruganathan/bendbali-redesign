import BendSite from "@/components/bend-site";

type HomeProps = {
  searchParams: Promise<{ package?: string | string[] }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const initialPackageType = params.package === "specialist" ? "specialist" : "regular";

  return <BendSite initialPackageType={initialPackageType} />;
}
