import { Badge, Card, Div, Headline, SimpleCell, Spacing, Text, Title } from "@vkontakte/vkui";
import { Link } from "react-router-dom";
import type { CourseSummary } from "@/types";

interface CourseCardProps {
  course: CourseSummary;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card mode="outline">
      <SimpleCell
        Component={Link}
        to={`/courses/${course.slug}`}
        subtitle={course.description}
        multiline
      >
        <Title level="3">{course.title}</Title>
      </SimpleCell>
      <Div>
        <Headline level="2">{course.duration || "Self-paced"}</Headline>
        <Spacing size={8} />
        <Text>{course.level}</Text>
        <Spacing size={8} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {course.tags.map((tag) => (
            <Badge key={tag} mode="prominent">
              {tag}
            </Badge>
          ))}
        </div>
      </Div>
    </Card>
  );
}
