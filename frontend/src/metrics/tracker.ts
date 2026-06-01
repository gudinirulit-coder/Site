const STORAGE_KEY = "autello_visit_count";

export class MetricsTracker {
  private readonly startedAt = Date.now();
  private readonly buttonClicks: Record<string, number> = {};
  private readonly sectionHovers: Record<string, number> = {};
  private readonly fieldsFocused: Record<string, number> = {};

  constructor() {
    this.initVisitCount();
    this.bindGlobalClicks();
  }

  private initVisitCount(): void {
    const prev = Number(sessionStorage.getItem(STORAGE_KEY) || "0");
    sessionStorage.setItem(STORAGE_KEY, String(prev + 1));
  }

  private bindGlobalClicks(): void {
    document.addEventListener(
      "click",
      (e) => {
        const el = (e.target as HTMLElement).closest<HTMLElement>(
          "[data-track]"
        );
        if (el?.dataset.track) this.trackClick(el.dataset.track);
      },
      true
    );
  }

  trackClick(id: string): void {
    this.buttonClicks[id] = (this.buttonClicks[id] || 0) + 1;
  }

  trackFieldFocus(field: string): void {
    this.fieldsFocused[field] = (this.fieldsFocused[field] || 0) + 1;
  }

  trackSectionHover(section: string): void {
    this.sectionHovers[section] = (this.sectionHovers[section] || 0) + 1;
  }

  bindSectionHover(section: string, element: HTMLElement): void {
    element.addEventListener("mouseenter", () => this.trackSectionHover(section));
  }

  getMetrics(extra: Record<string, unknown> = {}): Record<string, unknown> {
    return {
      time_on_page_seconds: Math.round((Date.now() - this.startedAt) / 1000),
      button_clicks: { ...this.buttonClicks },
      section_hovers: { ...this.sectionHovers },
      fields_focused: { ...this.fieldsFocused },
      return_visit_count: Number(sessionStorage.getItem(STORAGE_KEY) || "1"),
      page_url: location.href,
      referrer: document.referrer || null,
      screen: { w: window.innerWidth, h: window.innerHeight },
      language: navigator.language,
      ...extra,
    };
  }
}
