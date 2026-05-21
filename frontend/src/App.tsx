import { Route, Routes } from "react-router-dom";
import { AppRoot } from "@vkontakte/vkui";
import { Layout } from "@/components/Layout";
import { CatalogPage } from "@/pages/CatalogPage";
import { CoursePage } from "@/pages/CoursePage";
import { HomePage } from "@/pages/HomePage";
import { LessonPage } from "@/pages/LessonPage";
import { RoadmapPage } from "@/pages/RoadmapPage";
import { RoadmapsPage } from "@/pages/RoadmapsPage";
import { SupportPage } from "@/pages/SupportPage";

export default function App() {
  return (
    <AppRoot>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/courses/:slug" element={<CoursePage />} />
          <Route path="/courses/:courseSlug/lessons/:lessonSlug" element={<LessonPage />} />
          <Route path="/roadmaps" element={<RoadmapsPage />} />
          <Route path="/roadmaps/:slug" element={<RoadmapPage />} />
          <Route path="/support" element={<SupportPage />} />
        </Routes>
      </Layout>
    </AppRoot>
  );
}
