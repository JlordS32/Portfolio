export const EMAIL = "jlordsty128@gmail.com";
const EMAIL_PROMPTS = "Hi Jaylou,\n\nWhat I need built:\n\nWho will use it:\n\nWhen I need it:\n";
export const EMAIL_LINK = `mailto:${EMAIL}?subject=${encodeURIComponent("A project for you")}&body=${encodeURIComponent(EMAIL_PROMPTS)}`;
export const PHONE = "+61 449 977 526";
export const RESUME = "/jaylou-rasonabe-resume.pdf";

export const LINKEDIN = {
   label: "LinkedIn",
   href: "https://www.linkedin.com/in/jlords32/",
};

export const PROFILES = [
   { label: "GitHub", href: "https://github.com/jlords32" },
   LINKEDIN,
   { label: "Hugging Face", href: "https://huggingface.co/Jlords32" },
   { label: "itch.io", href: "https://jlords32.itch.io" },
];

export const SECTIONS = [
   { label: "Work", href: "#projects" },
   { label: "Experience", href: "#work" },
   { label: "Story", href: "#about" },
];

export const CODING_FEST = {
   label: "Official award results",
   href: "https://www.sydney.edu.au/engineering/news-and-events/events/coding-fest.html",
};
