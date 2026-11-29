document
  .querySelectorAll<HTMLElement>("[data-experience-carousel]")
  .forEach((carousel) => {
    const experiences = Array.from(
      carousel.querySelectorAll<HTMLElement>("[data-experience]"),
    );
    const previousButton = carousel.querySelector<HTMLButtonElement>(
      '[data-experience-nav="previous"]',
    );
    const nextButton = carousel.querySelector<HTMLButtonElement>(
      '[data-experience-nav="next"]',
    );
    const viewport = carousel.querySelector<HTMLElement>(
      "[data-experience-viewport]",
    );

    if (!previousButton || !nextButton || !viewport || experiences.length === 0) {
      return;
    }

    let currentIndex = Math.max(
      0,
      experiences.findIndex((experience) => !experience.hidden),
    );

    const showExperience = (index: number) => {
      currentIndex = Math.min(Math.max(index, 0), experiences.length - 1);

      experiences.forEach((experience, experienceIndex) => {
        const isActive = experienceIndex === currentIndex;
        experience.hidden = !isActive;
        experience.setAttribute("aria-hidden", String(!isActive));
      });

      previousButton.disabled = currentIndex === 0;
      nextButton.disabled = currentIndex === experiences.length - 1;
      viewport.scrollTo({ top: 0, behavior: "instant" });
    };

    previousButton.addEventListener("click", () => {
      showExperience(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
      showExperience(currentIndex + 1);
    });

    showExperience(currentIndex);
  });
