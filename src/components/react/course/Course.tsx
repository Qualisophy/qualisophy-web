import {
  InstructorCard,
  type Instructor,
} from "@/components/react/course/InstructorCard";
import {
  CourseInfo,
  type CourseDetails,
} from "@/components/react/course/CourseInfo";
import {
  CourseItinerary,
  type Module,
} from "@/components/react/course/CourseItinerary";
import { CourseFaq, type CourseFaqItem } from "@/components/react/course/CourseFaq";
import { useTranslations } from "@/hooks/useTranslations";

export interface CourseProps {
  modules: Module[];
  instructor?: Instructor | null;
  courseDetails: CourseDetails;
  courseId?: string;
  className?: string;
  courseDescription?: string;
  prerequisites?: string;
  /** Salidas profesionales: un párrafo, o una introducción opcional + puntos con viñetas */
  job?: string | { intro?: string; puntos: string[] };
  whatIsAbout?: string;
  /** Opcional: preguntas frecuentes propias del curso, al final de la columna principal */
  faqs?: CourseFaqItem[];
}

export const Course = ({
  modules,
  instructor,
  courseDetails,
  courseId,
  className = "",
  courseDescription,
  prerequisites,
  job,
  whatIsAbout,
  faqs,
}: CourseProps) => {
  const t = useTranslations();

  const gridClass = instructor
    ? "grid lg:grid-cols-3 gap-8"
    : "flex flex-col gap-8 max-w-4xl mx-auto";
  const leftColumnClass = instructor
    ? "bg-white lg:col-span-2 space-y-6"
    : "bg-white w-full space-y-6";

  return (
    <div className={`min-h-screen bg-white ${className}`}>
      <div className={gridClass}>
        {/* Columna Izquierda (o central si no hay instructor) - Módulos e Info */}
        <div className={leftColumnClass}>
          <CourseInfo courseDetails={courseDetails} courseId={courseId} />

          {/* Caja unificada para Descripción y De qué trata */}
          {(courseDescription || whatIsAbout) && (
            <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  school
                </span>
                ¿De qué trata esta formación?
              </h3>

              {courseDescription && (
                <p className="text-slate-700 text-base leading-relaxed mb-4">
                  {courseDescription}
                </p>
              )}

              {whatIsAbout && (
                <p className="text-slate-700 text-base leading-relaxed">
                  {whatIsAbout}
                </p>
              )}
            </div>
          )}

          <CourseItinerary modules={modules} />

          {job && (
            <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  work
                </span>
                Salidas Profesionales
              </h3>
              {typeof job === "string" ? (
                <p className="text-slate-700 text-base leading-relaxed">{job}</p>
              ) : (
                <>
                  {job.intro && (
                    <p className="text-slate-700 text-base leading-relaxed mb-4">
                      {job.intro}
                    </p>
                  )}
                  <ul className="space-y-3">
                    {job.puntos.map((punto, index) => {
                      // "Etiqueta: texto" → la etiqueta en negrita
                      const separador = punto.indexOf(": ");
                      const etiqueta = separador > 0 ? punto.slice(0, separador + 1) : "";
                      const texto = separador > 0 ? punto.slice(separador + 2) : punto;
                      return (
                        <li key={index} className="flex items-start gap-3">
                          <span
                            className="w-2 h-2 bg-secondary rounded-full mt-2.5 flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-slate-700 text-base leading-relaxed">
                            {etiqueta && (
                              <strong className="font-semibold text-slate-800">
                                {etiqueta}
                              </strong>
                            )}{" "}
                            {texto}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          )}

          {prerequisites && (
            <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">
                  info
                </span>
                Requisitos previos
              </h3>
              <p className="text-slate-700 text-base leading-relaxed">
                {prerequisites}
              </p>
            </div>
          )}

          {faqs && faqs.length > 0 && <CourseFaq faqs={faqs} />}
        </div>

        {/* Columna Derecha - Instructor y FAQ */}
        {instructor && (
          <div className="bg-white space-y-6">
            <InstructorCard instructor={instructor} />

            <div className="bg-white rounded-lg border border-gray-200 p-6 text-center shadow-sm">
              <h3 className="font-bold text-slate-800 mb-2">
                {t("course.faq.title")}
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                {t("course.faq.description")}
              </p>
              <a
                href={faqs && faqs.length > 0 ? "#faq" : "/faq"}
                className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-[#16223f] hover:bg-primary transition-colors w-full"
              >
                {t("course.faq.button")}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export type { Module, Instructor, CourseDetails };
