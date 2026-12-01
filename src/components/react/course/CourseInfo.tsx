import { Calendar, Clock, Gift, Globe } from "lucide-react";
import { Button } from "@/components/react/shared/Button";
import { useTranslations } from "@/hooks/useTranslations";

export interface CourseDetails {
  startDate: string;
  duration: string;
  schedule: string;
  regularPrice: string;
  /** Opcional: precio de oferta; si se indica, regularPrice se muestra tachado delante */
  offerPrice?: string;
  earlyBirdPrice: string;
  oldStudentsDiscount?: string;
  /** Opcional: si se indica, la segunda tarjeta muestra la modalidad en vez del horario */
  modality?: string;
  /** Opcional: recuadro destacado bajo el precio, con enlace a las condiciones en las FAQ (#faq) */
  highlight?: string;
  /** Opcional: línea destacada final (p. ej. "Oferta exclusiva por tiempo limitado") */
  offerText?: string;
}

interface CourseInfoProps {
  courseDetails: CourseDetails;
  courseId?: string;
  className?: string;
}

export const CourseInfoBar = ({
  icon,
  content,
  className = "",
}: {
  icon: React.ReactNode;
  content: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-lg py-3 px-3 md:px-5 flex items-center space-x-3 text-white ${className}`}
  >
    {icon}
    {content}
  </div>
);

export const CourseInfo = ({
  courseDetails,
  courseId,
  className = "",
}: CourseInfoProps) => {
  const t = useTranslations();

  // Detectamos si el curso está "Por definir"
  const isComingSoon = courseDetails.startDate
    .toLowerCase()
    .includes("por definir");

  const discountMessage =
    courseDetails.oldStudentsDiscount ||
    "25% de descuento extra para antiguos alumnos";

  const formatSchedule = (scheduleStr: string) => {
    if (scheduleStr.includes("/")) {
      const parts = scheduleStr.split("/");
      return (
        <div className="flex flex-col text-xs xl:text-sm 2xl:text-base font-semibold space-y-0.5">
          <span>Días: {parts[0].trim()}</span>
          <span>Horario: {parts[1].trim()} horas</span>
        </div>
      );
    }
    return (
      <span className="font-semibold text-xs xl:text-sm 2xl:text-base">
        Horario: {scheduleStr}
      </span>
    );
  };

  return (
    <div className={`bg-white ${className}`}>
      <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
        <CourseInfoBar
          className="bg-primary"
          icon={<Calendar className="w-6 h-6 md:w-7 md:h-7 flex-shrink-0" />}
          content={
            <span className="font-semibold text-xs xl:text-sm 2xl:text-base">
              Inicio: {courseDetails.startDate}
            </span>
          }
        />
        {courseDetails.modality ? (
          <CourseInfoBar
            className="bg-secondary"
            icon={<Globe className="w-6 h-6 md:w-7 md:h-7 flex-shrink-0" />}
            content={
              <span className="font-semibold text-xs xl:text-sm 2xl:text-base">
                Modalidad: {courseDetails.modality}
              </span>
            }
          />
        ) : (
          <CourseInfoBar
            className="bg-secondary"
            icon={<Clock className="w-6 h-6 md:w-7 md:h-7 flex-shrink-0" />}
            content={formatSchedule(courseDetails.schedule)}
          />
        )}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          Detalles del Curso
        </h2>
        <div className="space-y-3">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
            <span className="text-slate-600 text-sm font-medium">Inicio:</span>
            <span className="font-semibold text-slate-800 text-sm">
              {courseDetails.startDate}
            </span>
          </div>
          {courseDetails.modality && (
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
              <span className="text-slate-600 text-sm font-medium">
                Modalidad:
              </span>
              <span className="font-semibold text-slate-800 text-sm">
                {courseDetails.modality}
              </span>
            </div>
          )}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
            <span className="text-slate-600 text-sm font-medium">
              Duración:
            </span>
            <span className="font-semibold text-slate-800 text-sm">
              {courseDetails.duration}
            </span>
          </div>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
            <span className="text-slate-600 text-sm font-medium">Horario:</span>
            {/* whitespace-pre-line: los saltos de línea del YAML se muestran (p. ej. reconversión laboral) */}
            <span className="font-semibold text-slate-800 text-sm whitespace-pre-line lg:text-right">
              {courseDetails.schedule}
            </span>
          </div>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
            <span className="text-slate-600 text-sm font-medium">Coste:</span>
            {courseDetails.offerPrice ? (
              <span className="font-semibold text-sm">
                <span className="sr-only">Antes </span>
                <del className="text-slate-400 font-normal mr-2">
                  {courseDetails.regularPrice}
                </del>
                <span className="sr-only">, ahora </span>
                <span className="text-green-700">{courseDetails.offerPrice}</span>
              </span>
            ) : (
              <span className="font-semibold text-slate-800 text-sm">
                {courseDetails.regularPrice}
              </span>
            )}
          </div>

          {/* Ocultamos inscripción anticipada y descuento si está por definir */}
          {!isComingSoon && (
            <>
              {courseDetails.earlyBirdPrice && (
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
                  <span className="text-slate-600 text-sm font-medium">
                    Inscripción anticipada:
                  </span>
                  <span className="font-semibold text-green-700 text-sm">
                    {courseDetails.earlyBirdPrice}
                  </span>
                </div>
              )}
              <div className="flex flex-col items-center gap-1 w-full pt-5 mt-3 border-t border-gray-100">
                <span className="font-bold text-green-700 text-sm text-center">
                  {discountMessage}
                </span>
                {courseDetails.offerText && (
                  <span className="font-bold text-green-700 text-sm text-center">
                    {courseDetails.offerText}
                  </span>
                )}
              </div>
            </>
          )}

          {courseDetails.highlight && (
            <div className="flex items-start gap-3 rounded-lg bg-primary/10 p-4 mt-2">
              <Gift className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm font-semibold text-secondary leading-relaxed">
                {courseDetails.highlight}{" "}
                <a
                  href="#faq"
                  className="underline font-bold rounded focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {t("course.highlight.conditions")}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>

      {courseId && (
        <div className="flex justify-center mt-6">
          {/* Si está por definir, pasamos un type=interest por la URL */}
          <a
            href={
              isComingSoon
                ? `/course-enrollment?course=${courseId}&type=interest`
                : `/course-enrollment?course=${courseId}`
            }
          >
            <Button
              variant="primary" // variante 'primary' mapea a sólido Primary celeste
              size="md"
              className="font-bold shadow-md bg-primary hover:bg-secondary text-white border-primary transition-colors duration-200"
            >
              {isComingSoon ? "Me interesa el curso" : t("button.enroll")}
            </Button>
          </a>
        </div>
      )}
    </div>
  );
};
