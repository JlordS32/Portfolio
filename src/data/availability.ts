const FINISHES_UNI = new Date("2027-11-21T00:00:00+11:00");

const hasFinishedUni = Date.now() >= FINISHES_UNI.getTime();

export const STUDY_LINE = hasFinishedUni
   ? "with a Computer Science (Honours) degree in AI from UTS"
   : "finishing Computer Science (Honours) in AI at UTS";

export const AVAILABILITY = hasFinishedUni
   ? "Open to full-time developer and AI roles, and freelance projects. Sydney or remote."
   : "Open to part-time developer work and freelance projects now, and full-time roles from the end of 2027. Sydney or remote.";
