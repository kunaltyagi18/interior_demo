import Landing from "./components/landing";

export default function Page() {
  return (
    <Landing heroPoster={{
      src: "/media/hero-poster.webp",
      alt: "Sunlit lounge with a curved cognac velvet sofa, an olive chair, and a brass lamp",
    }} />
  );
}
