import { createFileRoute } from "@tanstack/react-router";
import ProfilePage from "@/components/ProfilePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayliee — Designer & Developer" },
      { name: "description", content: "Graphic designer, web & minecraft developer with 4 years of experience." },
      { property: "og:title", content: "Ayliee — Designer & Developer" },
      { property: "og:description", content: "Graphic designer, web & minecraft developer with 4 years of experience." },
    ],
  }),
  component: Index,
});

function Index() {
  return <ProfilePage />;
}
