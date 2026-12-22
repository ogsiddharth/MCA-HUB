/**
 * CENTRAL GOOGLE DRIVE LINK CONFIGURATION
 *
 * How to update links:
 * 1. Create or open a folder in Google Drive.
 * 2. Copy its share link (make sure sharing is set to "Anyone with the link -> Viewer").
 * 3. Paste the URL into the matching field below.
 * 4. Leave any field empty ("") to automatically fall back to the main root folder URL.
 *
 * Do NOT invent placeholder URLs — empty strings safely use `driveLinks.root`.
 */

export const DRIVE_ROOT_URL =
  "https://drive.google.com/drive/folders/1WjwUO-CzW7Lkrh7u0HlCj2amjK5K9uIH?usp=sharing";

export interface DriveSemesterConfig {
  label: string;
  /** Optional Drive folder URL for the entire semester */
  folderUrl?: string;
  /** Optional Drive folder URLs keyed by subject key */
  subjects: Record<string, string>;
}

export interface DriveLinksConfig {
  root: string;
  semesters: {
    semester1: DriveSemesterConfig;
    semester2: DriveSemesterConfig;
    semester3: DriveSemesterConfig;
    semester4: DriveSemesterConfig;
    [key: string]: DriveSemesterConfig;
  };
}

export const driveLinks: DriveLinksConfig = {
  root: DRIVE_ROOT_URL,

  semesters: {
    semester1: {
      label: "MCA 1st Semester",
      folderUrl: "",
      subjects: {
        nmc101: "",
        cProgramming: "",
        coa: "",
        discreteMaths: "",
        cyberSecurity: "",
        pmc: "",
      },
    },
    semester2: {
      label: "MCA 2nd Semester",
      folderUrl: "",
      subjects: {},
    },
    semester3: {
      label: "MCA 3rd Semester",
      folderUrl: "",
      subjects: {},
    },
    semester4: {
      label: "MCA 4th Semester",
      folderUrl: "",
      subjects: {},
    },
  },
};

/**
 * Returns a specific Google Drive link if configured, otherwise falls back
 * safely to the main MCA Notes Hub root Drive folder.
 */
export function resolveDriveLink(specificUrl?: string): {
  url: string;
  isSpecific: boolean;
} {
  const cleaned = specificUrl?.trim() ?? "";
  if (cleaned.length > 0) {
    return { url: cleaned, isSpecific: true };
  }
  return { url: driveLinks.root, isSpecific: false };
}

/**
 * Looks up a subject's Drive link from `driveLinks`, falling back to its semester
 * folder link (if set) and finally to `driveLinks.root`.
 */
export function getSubjectDriveLink(
  semesterKey: string,
  subjectDriveKey?: string
): { url: string; isSpecific: boolean } {
  const semester = driveLinks.semesters[semesterKey];
  if (semester) {
    const subjectUrl = subjectDriveKey
      ? semester.subjects[subjectDriveKey]?.trim()
      : "";
    if (subjectUrl) {
      return { url: subjectUrl, isSpecific: true };
    }

    const semUrl = semester.folderUrl?.trim();
    if (semUrl) {
      return { url: semUrl, isSpecific: true };
    }
  }

  return { url: driveLinks.root, isSpecific: false };
}

/**
 * Looks up a specific semester Drive link, falling back to `driveLinks.root`.
 */
export function getSemesterDriveLink(semesterKey: string): {
  url: string;
  isSpecific: boolean;
} {
  const semUrl = driveLinks.semesters[semesterKey]?.folderUrl?.trim();
  if (semUrl) {
    return { url: semUrl, isSpecific: true };
  }
  return { url: driveLinks.root, isSpecific: false };
}
