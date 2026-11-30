"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ExternalLink } from "lucide-react";
import { LanguageProvider, LanguageToggle, useLanguage, type Lang } from "../../LanguageContext";
import type { StrategicPlatformSlug } from "../../data/strategic-platform-projects/types";
import { getStrategicPlatformBySlug, t } from "../../data/strategic-platform-projects";
import { controlTower } from "../../data/prosjekter/control-tower";
import { aiTransformationValueRealization } from "../../data/prosjekter/ai-transformation-value-realization";
import { predictiveSalesCoach } from "../../data/prosjekter/predictive-sales-coach";
import { flowSignal } from "../../data/prosjekter/flowsignal";
import { aiReadinessScan } from "../../data/prosjekter/ai-readiness-scan";
import { smbSalgsflytSjekken } from "../../data/prosjekter/smb-salgsflyt-sjekken";
import { prosjektoppgaveStrategiskImplementering } from "../../data/prosjekter/prosjektoppgave-strategisk-implementering";
import { skoyenasenTannklinikk } from "../../data/prosjekter/skoyenasen-tannklinikk";
import { mariusottesenNettside } from "../../data/prosjekter/mariusottesen-nettside";
import { mariusDigitaleAiAssistent } from "../../data/prosjekter/marius-digitale-ai-assistent";
import { rowSolutions } from "../../data/prosjekter/row-solutions";
import { rowJulekalenderen2026 } from "../../data/prosjekter/row-julekalenderen-2026";
import { aiAssistertInnsiktsagent } from "../../data/prosjekter/ai-assistert-innsiktsagent";
import { aiAssistertInnsiktsOgInnholdsagent } from "../../data/prosjekter/ai-assistert-innsikts-og-innholdsagent";
import { aiArkitekturBeslutningsstotte } from "../../data/prosjekter/ai-arkitektur-beslutningsstotte";
import { aiValueLabOslo } from "../../data/prosjekter/ai-value-lab-oslo";
import { aiDiscovery } from "../../data/prosjekter/ai-discovery";
import { aiLaget } from "../../data/prosjekter/ai-laget";
import { getTranslation } from "../../data/translations";
import { eventPlanner } from "../../data/prosjekter/event-planner";
import { bilagsassistent } from "../../data/prosjekter/bilagsassistent";
import type { ProsjektType } from "../../data/prosjekter/predictive-sales-coach";
import {
  blockTitleClass,
  cardTitleClass,
  pageTitleClass,
  sectionHeadingClass,
  sectionHeadingWrapClass,
} from "../../lib/typography";
import { formatProsjektPlain } from "../../lib/product-brand";
import ProjectStatusBadge from "./ProjectStatusBadge";
import ProjectCTAGroup from "../project-v2/ProjectCTAGroup";
import ProjectModuleGrid from "./ProjectModuleGrid";
import ScalabilitySection from "./ScalabilitySection";
import ProjectHero from "../project-v2/ProjectHero";
import ProjectImageModal from "../project-v2/ProjectImageModal";
import ProjectApplicationGroups from "../project-v2/ProjectApplicationGroups";
import NumberedStepGrid from "./NumberedStepGrid";
import DemoPortfolioSection from "./DemoPortfolioSection";
import GovernanceScenariosSection from "./GovernanceScenariosSection";
import ProjectFaqSection from "./ProjectFaqSection";
import { PROJECT_CTA_SECONDARY_CLASS } from "../../lib/project-v2-cta-styles";
import { getProjectV2ById } from "../../data/projects-v2/registry";
import { buildProjectDetailCta, projectDetailHeaderCta } from "../../data/projects-v2/cta";
import { buildProjectContactHref, CONTACT_QUERY_TEMA } from "../../lib/project-contact-query";
import { PROJECT_CATEGORY_LABELS } from "../../lib/project-v2-category";
import ProjectDateMetadata from "../project-v2/ProjectDateMetadata";
import { resolveDetailHeroFit } from "../../lib/project-v2-image";
import LocaleLink from "../LocaleLink";
import SiteLegalFooter from "../SiteLegalFooter";
import ProjectBackToPortfolioLink from "../project-v2/ProjectBackToPortfolioLink";
import ProjectRelevantVidere from "../project-v2/ProjectRelevantVidere";
import ProjectV2ScalabilityFallback from "../project-v2/ProjectV2ScalabilityFallback";
import ProjectEarlyMocContact from "./ProjectEarlyMocContact";
import PodcastListenSection from "./PodcastListenSection";
import { TIDLIG_KONTAKT_BODY_BY_SLUG } from "../../data/strategic-platform-projects/tidlig-kontakt-copy";

const linkClass =
  "text-indigo-400 underline underline-offset-2 decoration-indigo-500/70 hover:text-indigo-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400";

function MultilineBody({ text, className }: { text: string; className: string }) {
  const paragraphs = text.split("\n\n").filter(Boolean);
  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className={className}>
          {paragraph.split("\n").map((line, index) => (
            <React.Fragment key={`${index}-${line.slice(0, 30)}`}>
              {index > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </p>
      ))}
    </div>
  );
}

const bodyTextClass = "text-base leading-relaxed font-light w-full min-w-0 max-w-none text-slate-400";

const prosjektBySlug: Record<StrategicPlatformSlug, ProsjektType> = {
  "control-tower": controlTower,
  "ai-transformation-value-realization": aiTransformationValueRealization,
  "predictive-sales-coach": predictiveSalesCoach,
  flowsignal: flowSignal,
  "ai-readiness-scan": aiReadinessScan,
  "ai-discovery": aiDiscovery,
  "salgsflyt-sjekken": smbSalgsflytSjekken,
  "strategisk-ai-implementering": prosjektoppgaveStrategiskImplementering,
  "skoyenasen-tannklinikk": skoyenasenTannklinikk,
  "mariusottesen-nettside": mariusottesenNettside,
  "marius-digitale-ai-assistent": mariusDigitaleAiAssistent,
  "row-solutions": rowSolutions,
  "row-julekalenderen-2026": rowJulekalenderen2026,
  "agentisk-arbeidsflyt": aiAssistertInnsiktsagent,
  "ai-innsikts-og-innholdsmotor": aiAssistertInnsiktsOgInnholdsagent,
  "ai-arkitektur-beslutningsstotte": aiArkitekturBeslutningsstotte,
  "ai-value-lab-oslo": aiValueLabOslo,
  "ai-laget": aiLaget,
  "event-planner": eventPlanner,
  bilagsassistent,
};

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className={sectionHeadingWrapClass}>
      <h2 id={id} className={sectionHeadingClass}>
        {children}
      </h2>
    </div>
  );
}

function StrategicProjectDetailInner({ slug }: { slug: StrategicPlatformSlug }) {
  const { lang } = useLanguage();
  const platform = getStrategicPlatformBySlug(slug);
  const prosjekt = prosjektBySlug[slug];
  const projectV2 = getProjectV2ById(prosjekt.id);
  const detailCta = projectV2 ? buildProjectDetailCta(projectV2) : null;
  const { detail } = platform;
  const heroSrc = projectV2?.detailHeroImage ?? prosjekt.bildeUrl;
  const heroAlt = projectV2?.detailHeroAlt ?? projectV2?.altText ?? detail.hero.bildeAlt;
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <div className="py-4 text-left w-full overflow-x-hidden min-w-0">
      <nav className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/40 pb-4">
        <LocaleLink href="/" className="flex items-center gap-2 group shrink-0" aria-label={lang === "no" ? "Til forsiden" : "Go to home"}>
          <div className="w-9 h-9 rounded-full overflow-hidden bg-slate-800 shrink-0">
            <Image src="/images/ikon.png" alt="Marius Ottesen" width={36} height={36} className="w-full h-full object-cover" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 group-hover:text-indigo-300">
            Marius Ottesen Consulting
          </span>
        </LocaleLink>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <LocaleLink href="/consulting" className={linkClass} data-analytics-cta="project_header_consulting">
            Consulting
          </LocaleLink>
          <LocaleLink href="/prosjekter" className={linkClass}>
            {lang === "no" ? "Prosjekter" : "Projects"}
          </LocaleLink>
          <LocaleLink href="/kontakt" className={linkClass} data-analytics-cta="project_header_kontakt">
            {lang === "no" ? "Kontakt" : "Contact"}
          </LocaleLink>
          <LanguageToggle />
        </div>
      </nav>

      <ProjectBackToPortfolioLink />

      <header className="border-b border-white/10 pb-6 mb-8 space-y-4">
        <ProjectStatusBadge label={detail.statusBadge} lang={lang} />
        {projectV2 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-mono uppercase tracking-widest text-slate-500">
            {projectV2.overviewMetadataLine ? (
              <span className="text-indigo-400 font-bold">{t(projectV2.overviewMetadataLine, lang)}</span>
            ) : (
              <>
                <ProjectDateMetadata project={projectV2} lang={lang} className="text-indigo-400 font-bold" />
                <span aria-hidden="true">·</span>
                <span>{PROJECT_CATEGORY_LABELS[projectV2.category][lang]}</span>
              </>
            )}
          </div>
        )}
        <h1
          className={`${pageTitleClass} mb-2`}
          dangerouslySetInnerHTML={{
            __html: formatProsjektPlain(prosjekt.tittel[lang], prosjekt.id),
          }}
        />
        <p className="text-lg md:text-xl text-indigo-300/90 font-medium italic">{t(detail.hero.verdiforslag, lang)}</p>
        <MultilineBody
          text={t(detail.hero.executiveSummary, lang)}
          className={`text-slate-300 ${bodyTextClass}`}
        />

        <ProjectHero
          src={heroSrc}
          alt={t(heroAlt, lang)}
          lang={lang}
          onImageClick={
            projectV2?.overviewImageMissing
              ? undefined
              : (src, alt) => setActiveImage({ src, alt })
          }
          objectPosition={projectV2?.detailHeroObjectPosition}
          fit={resolveDetailHeroFit(projectV2?.needsNewDetailHero ?? projectV2?.detailHeroMissing)}
          aspectRatio={projectV2?.detailHeroAspectRatio}
          maxWidthPx={projectV2?.detailHeroMaxWidthPx}
          maxHeightPx={projectV2?.detailHeroMaxHeightPx}
          frameless={projectV2?.detailHeroFrameless}
          empty={projectV2?.detailHeroMissing}
        />

        {projectV2 && detailCta ? (
          <ProjectCTAGroup lang={lang} config={projectDetailHeaderCta(detailCta)} />
        ) : null}
      </header>

      {projectV2 &&
      slug !== "salgsflyt-sjekken" &&
      detail.avslutning.showContactPrimary &&
      detail.avslutning.contactPrimaryLabel &&
      TIDLIG_KONTAKT_BODY_BY_SLUG[slug] ? (
        <ProjectEarlyMocContact
          lang={lang}
          projectSlug={projectV2.slug}
          body={TIDLIG_KONTAKT_BODY_BY_SLUG[slug]!}
          contactPrimaryLabel={detail.avslutning.contactPrimaryLabel}
        />
      ) : null}

      {detail.kortFortalt && (
        <section
          aria-labelledby="plattform-kort-fortalt"
          className="mb-10 p-6 bg-slate-900/40 rounded-2xl border border-slate-800"
        >
          <h2 id="plattform-kort-fortalt" className={`${blockTitleClass} mb-3`}>
            {t(detail.kortFortalt.heading, lang)}
          </h2>
          <MultilineBody text={t(detail.kortFortalt.body, lang)} className={bodyTextClass} />
          {detail.kortFortalt.link ? (
            <div className="mt-5">
              <Link
                href={detail.kortFortalt.link.href}
                className={PROJECT_CTA_SECONDARY_CLASS}
                {...(detail.kortFortalt.link.external !== false &&
                detail.kortFortalt.link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {t(detail.kortFortalt.link.label, lang)}
                <ExternalLink size={16} aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </section>
      )}

      <section aria-labelledby="plattform-utfordring" className="mb-10">
        <SectionHeading id="plattform-utfordring">{t(detail.utfordring.heading, lang)}</SectionHeading>
        <MultilineBody text={t(detail.utfordring.body, lang)} className={bodyTextClass} />
        {detail.utfordring.followUp ? (
          <div className="mt-4 space-y-4">
            <MultilineBody text={t(detail.utfordring.followUp.body, lang)} className={bodyTextClass} />
            <p>
              <Link
                href={detail.utfordring.followUp.link.href}
                className={`${linkClass} font-semibold`}
                {...(detail.utfordring.followUp.link.external !== false &&
                detail.utfordring.followUp.link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {t(detail.utfordring.followUp.link.label, lang)}
              </Link>
            </p>
          </div>
        ) : null}
      </section>

      {slug === "event-planner" && detail.bygget && (
        <section aria-labelledby="plattform-bygget" className="mb-10">
          <SectionHeading id="plattform-bygget">{t(detail.bygget.heading, lang)}</SectionHeading>
          {detail.bygget.body && <p className={`${bodyTextClass} mb-4`}>{t(detail.bygget.body, lang)}</p>}
          {detail.bygget.items.length > 0 && (
            <ul className="space-y-2">
              {detail.bygget.items.map((item) => (
                <li key={item.no} className="flex items-start gap-2 text-sm text-slate-400 font-light leading-relaxed">
                  <ChevronRight size={14} className="text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t(item, lang)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section aria-labelledby="plattform-logikk" className="mb-10">
        <SectionHeading id="plattform-logikk">{t(detail.logikk.heading, lang)}</SectionHeading>
        <p className={`${bodyTextClass} mb-4`}>{t(detail.logikk.body, lang)}</p>
        {detail.logikk.predictiveForklaring && (
          <div className="mb-4 p-4 bg-slate-900/40 rounded-xl border border-slate-800 space-y-2 min-w-0">
            <h3 className={cardTitleClass}>{t(detail.logikk.predictiveForklaring.heading, lang)}</h3>
            <p className="text-sm text-slate-400 font-light leading-relaxed">
              {t(detail.logikk.predictiveForklaring.body, lang)}
            </p>
          </div>
        )}
        {detail.logikk.steps && detail.logikk.steps.length > 0 && (
          <NumberedStepGrid steps={detail.logikk.steps} lang={lang} className="mb-4" />
        )}
        {detail.logikk.after && <MultilineBody text={t(detail.logikk.after, lang)} className={bodyTextClass} />}
      </section>

      {detail.podcastListen ? (
        <PodcastListenSection data={detail.podcastListen} lang={lang} />
      ) : null}

      {detail.contentSections?.map((section) => (
        <section
          key={section.heading.no}
          aria-labelledby={`plattform-content-${section.heading.no}`}
          className="mb-10"
        >
          <SectionHeading id={`plattform-content-${section.heading.no}`}>
            {t(section.heading, lang)}
          </SectionHeading>
          <MultilineBody text={t(section.body, lang)} className={bodyTextClass} />
          {section.toolLinks && section.toolLinks.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {section.toolLinks.map((item) => (
                <li
                  key={item.href}
                  className="flex items-start gap-2 text-sm text-slate-400 font-light leading-relaxed"
                >
                  <ChevronRight size={14} className="text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <Link
                      href={item.href}
                      className={`${linkClass} font-semibold text-slate-300`}
                      {...(item.external !== false && item.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {t(item.name, lang)}
                    </Link>
                    <span aria-hidden="true"> – </span>
                    {t(item.description, lang)}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          {section.flowLine && (
            <p className={`${bodyTextClass} mt-4 text-indigo-300/90 font-medium`}>
              {t(section.flowLine, lang).split("\n").map((line, index) => (
                <React.Fragment key={`${index}-${line.slice(0, 20)}`}>
                  {index > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </p>
          )}
          {section.steps && section.steps.length > 0 && (
            <NumberedStepGrid steps={section.steps} lang={lang} className="mt-4" />
          )}
          {section.link ? (
            <div className="mt-5">
              <Link
                href={section.link.href}
                className={PROJECT_CTA_SECONDARY_CLASS}
                {...(section.link.external !== false && section.link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {t(section.link.label, lang)}
                <ExternalLink size={16} aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </section>
      ))}

      {detail.datagrunnlag && slug !== "event-planner" && (
        <section aria-labelledby="plattform-datagrunnlag" className="mb-10">
          <SectionHeading id="plattform-datagrunnlag">{t(detail.datagrunnlag.heading, lang)}</SectionHeading>
          <p className={bodyTextClass}>{t(detail.datagrunnlag.body, lang)}</p>
        </section>
      )}

      {detail.governanceScenarios && (
        <GovernanceScenariosSection data={detail.governanceScenarios} lang={lang} />
      )}

      {slug !== "event-planner" && detail.bygget && (
        <section aria-labelledby="plattform-bygget" className="mb-10">
          <SectionHeading id="plattform-bygget">{t(detail.bygget.heading, lang)}</SectionHeading>
          {detail.bygget.body && <p className={`${bodyTextClass} mb-4`}>{t(detail.bygget.body, lang)}</p>}
          {detail.bygget.items.length > 0 && (
            <ul className="space-y-2">
              {detail.bygget.items.map((item) => (
                <li key={item.no} className="flex items-start gap-2 text-sm text-slate-400 font-light leading-relaxed">
                  <ChevronRight size={14} className="text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t(item, lang)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {detail.moduler && (
        <section id="plattform-moduler" aria-labelledby="plattform-moduler-heading" className="mb-10 scroll-mt-24">
          <SectionHeading id="plattform-moduler-heading">{t(detail.moduler.heading, lang)}</SectionHeading>
          {detail.moduler.intro && <p className={`${bodyTextClass} mb-4`}>{t(detail.moduler.intro, lang)}</p>}
          <ProjectModuleGrid
            modules={detail.moduler.modules}
            lang={lang}
            category={projectV2?.category}
            slug={slug}
          />
        </section>
      )}

      {((detail.hvordan.intro && t(detail.hvordan.intro, lang).trim()) ||
        (detail.hvordan.detaljpunkter && detail.hvordan.detaljpunkter.length > 0) ||
        (detail.hvordan.steps && detail.hvordan.steps.length > 0)) && (
        <section aria-labelledby="plattform-hvordan" className="mb-10">
          <SectionHeading id="plattform-hvordan">{t(detail.hvordan.heading, lang)}</SectionHeading>
          {detail.hvordan.intro && <p className={`${bodyTextClass} mb-4`}>{t(detail.hvordan.intro, lang)}</p>}
          {detail.hvordan.detaljpunkter && detail.hvordan.detaljpunkter.length > 0 ? (
            <ul className="space-y-2">
              {detail.hvordan.detaljpunkter.map((punkt) => (
                <li key={punkt.no} className="flex items-start gap-2 text-sm text-slate-400 font-light leading-relaxed">
                  <ChevronRight size={14} className="text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t(punkt, lang)}</span>
                </li>
              ))}
            </ul>
          ) : detail.hvordan.steps && detail.hvordan.steps.length > 0 ? (
            <NumberedStepGrid steps={detail.hvordan.steps} lang={lang} />
          ) : null}
        </section>
      )}

      {detail.datagrunnlag && slug === "event-planner" && (
        <section aria-labelledby="plattform-datagrunnlag" className="mb-10">
          <SectionHeading id="plattform-datagrunnlag">{t(detail.datagrunnlag.heading, lang)}</SectionHeading>
          <p className={bodyTextClass}>{t(detail.datagrunnlag.body, lang)}</p>
        </section>
      )}

      {detail.demoPortfolio && <DemoPortfolioSection data={detail.demoPortfolio} lang={lang} />}

      {detail.relevans && (
      <section aria-labelledby="plattform-relevans" className="mb-10">
        <SectionHeading id="plattform-relevans">{t(detail.relevans.heading, lang)}</SectionHeading>
        {detail.relevans.sections && detail.relevans.sections.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {detail.relevans.sections.map((section) => (
              <div key={section.tittel.no} className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 space-y-2 min-w-0">
                <h3 className={cardTitleClass}>{t(section.tittel, lang)}</h3>
                <p className="text-slate-400 text-sm font-light leading-relaxed">{t(section.tekst, lang)}</p>
              </div>
            ))}
          </div>
        ) : detail.relevans.body ? (
          <MultilineBody text={t(detail.relevans.body, lang)} className={bodyTextClass} />
        ) : null}
      </section>
      )}

      {detail.effektomrader && (
        <section aria-labelledby="plattform-effektomrader" className="mb-10">
          <SectionHeading id="plattform-effektomrader">{t(detail.effektomrader.heading, lang)}</SectionHeading>
          <ul className="space-y-2">
            {detail.effektomrader.punkter.map((punkt) => (
              <li key={punkt.no} className="flex items-start gap-2 text-sm text-slate-400 font-light leading-relaxed">
                <ChevronRight size={14} className="text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t(punkt, lang)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {detail.anvendelsesformat && (
        <section aria-labelledby="plattform-anvendelsesformat" className="mb-10">
          <SectionHeading id="plattform-anvendelsesformat">{t(detail.anvendelsesformat.heading, lang)}</SectionHeading>
          <NumberedStepGrid steps={detail.anvendelsesformat.steg} lang={lang} />
        </section>
      )}

      {projectV2?.applicationGroups && (
        <ProjectApplicationGroups groups={projectV2.applicationGroups} lang={lang} />
      )}

      {detail.status && (
        <section aria-labelledby="plattform-status" className="mb-10 p-6 bg-slate-900/40 rounded-2xl border border-slate-800">
          <h2 id="plattform-status" className={`${blockTitleClass} mb-3`}>
            {t(detail.status.heading, lang)}
          </h2>
          <MultilineBody text={t(detail.status.body, lang)} className={`text-sm ${bodyTextClass}`} />
        </section>
      )}

      {projectV2 ? <ProjectRelevantVidere project={projectV2} lang={lang} variant="detail" /> : null}

      {detail.skalerbarhet ? (
        <section aria-labelledby="plattform-skalerbarhet" className="mb-10 space-y-4">
          <SectionHeading id="plattform-skalerbarhet">{t(detail.skalerbarhet.heading, lang)}</SectionHeading>
          <ScalabilitySection data={detail.skalerbarhet} lang={lang} />
        </section>
      ) : projectV2 ? (
        <ProjectV2ScalabilityFallback overview={projectV2.overview} lang={lang} />
      ) : null}

      {detail.faq && (
        <ProjectFaqSection heading={detail.faq.heading} items={detail.faq.items} lang={lang} />
      )}

      {detail.utvikler && slug !== "salgsflyt-sjekken" && (
        <section aria-labelledby="plattform-utvikler" className="mb-10 p-6 bg-slate-900/40 rounded-2xl border border-slate-800 space-y-2">
          <h2 id="plattform-utvikler" className={`${blockTitleClass} mb-1`}>
            {t(detail.utvikler.navn, lang)}
          </h2>
          <p className="text-sm text-indigo-300/90 font-medium italic">{t(detail.utvikler.rolle, lang)}</p>
          <p className={`text-sm ${bodyTextClass}`}>{t(detail.utvikler.beskrivelse, lang)}</p>
        </section>
      )}

      {detail.methodDisclaimer && (
        <p className="mb-10 text-sm text-slate-500 font-light leading-relaxed border-t border-slate-800/80 pt-6">
          {t(detail.methodDisclaimer, lang)}
        </p>
      )}

      <section
        aria-labelledby="plattform-avslutning"
        className="p-8 bg-slate-900/40 rounded-2xl border border-indigo-500/20 shadow-xl space-y-4"
      >
        <h2 id="plattform-avslutning" className={sectionHeadingClass.replace("mb-4", "mb-2")}>
          {t(detail.avslutning.heading, lang)}
        </h2>
        <p className={`text-slate-300 ${bodyTextClass}`}>{t(detail.avslutning.body, lang)}</p>
        {projectV2 && detailCta ? (
          <ProjectCTAGroup
            lang={lang}
            config={
              detail.avslutning.showContactPrimary
                ? {
                    primary: {
                      href: buildProjectContactHref(CONTACT_QUERY_TEMA.anvendelse, projectV2.slug),
                      label: detail.avslutning.contactPrimaryLabel ?? {
                        no: "Ta kontakt",
                        en: "Contact",
                      },
                    },
                    secondary: {
                      href: "/prosjekter",
                      label:
                        detail.avslutning.secondaryLabel ?? {
                          no: getTranslation("prosjekter.back", "no"),
                          en: getTranslation("prosjekter.back", "en"),
                        },
                    },
                  }
                : (detailCta ?? {
                    primary: {
                      href: "/prosjekter",
                      label:
                        detail.avslutning.secondaryLabel ?? {
                          no: getTranslation("prosjekter.back", "no"),
                          en: getTranslation("prosjekter.back", "en"),
                        },
                    },
                  })
            }
          />
        ) : null}
      </section>

      <footer className="mt-10 pt-6 border-t border-slate-800/40">
        <SiteLegalFooter showOrgNumber={false} />
      </footer>

      {activeImage && (
        <ProjectImageModal
          src={activeImage.src}
          alt={activeImage.alt}
          lang={lang}
          onClose={() => setActiveImage(null)}
        />
      )}
    </div>
  );
}

export default function StrategicProjectDetailPage({
  slug,
  initialLang = "no",
}: {
  slug: StrategicPlatformSlug;
  initialLang?: Lang;
}) {
  return (
    <LanguageProvider initialLang={initialLang}>
      <main className="min-h-screen bg-slate-950 text-slate-200 px-16 sm:px-24 md:px-32 lg:px-40 xl:px-48 2xl:px-56 py-4 md:py-8 relative overflow-x-hidden w-full">
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <StrategicProjectDetailInner slug={slug} />
        </div>
      </main>
    </LanguageProvider>
  );
}
