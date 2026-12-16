import type { Metadata } from "next";
import { AnnouncementList } from "@/components/news";
import { Contact } from "@/components/contact";
import { getAnnouncements } from "@/content/news";

export const metadata: Metadata = { title: "Announcements", description: "Term dates, exams and admissions notices." };

export default async function AnnouncementsPage() {
  const items = await getAnnouncements();
  return (
    <>
      <section className="band page-top">
        <div className="wrap">
          <h1>Announcements</h1>
          <p className="lead">Term and exam dates follow the national 2026/2027 school calendar.</p>
          <AnnouncementList items={items} />
        </div>
      </section>
      <Contact />
    </>
  );
}
