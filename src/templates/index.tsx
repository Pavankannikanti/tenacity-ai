import React from "react";
import type { ResumeData } from "../types/resume";
import { ClassicTemplate } from "../components/templates/ClassicTemplate";
import { ModernTemplate } from "../components/templates/ModernTemplate";
import ExecutiveTemplate from "../components/templates/ExecutiveTemplate";
import SidebarDarkTemplate from "../components/templates/SidebarDarkTemplate";
import StudentTemplate from "../components/templates/StudentTemplate";

export type TemplateId =
    | "classic"
    | "modern"
    | "executive"
    | "sidebarDark"
    | "student";

export const TEMPLATE_LABELS: Record<TemplateId, string> = {
    classic: "Classic",
    modern: "Modern Clean",
    executive: "Executive",
    sidebarDark: "Dark Sidebar",
    student: "Student",
};

export const TEMPLATE_COMPONENTS: Record<
    TemplateId,
    React.FC<{ data: ResumeData }>
> = {
    classic: ClassicTemplate,
    modern: ModernTemplate,
    executive: ExecutiveTemplate,
    sidebarDark: SidebarDarkTemplate,
    student: StudentTemplate,
};
