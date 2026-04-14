import {permanentRedirect} from "next/navigation";

interface Props {
  searchParams: Promise<Record<string, string>>
}

export default async function RootPage({ searchParams }: Props) {
  const queryParams = new URLSearchParams(await searchParams);
  const redirectUrl = queryParams.toString()
    ? `/en?${queryParams.toString()}`
    : "/en";
  return permanentRedirect(redirectUrl);
}
