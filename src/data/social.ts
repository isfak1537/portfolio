export interface ContactInfo {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  location: string;
  resumeUrl: string;
  portfolioUrl: string;
}

export const contactInfo: ContactInfo = {
  email: "isfaksikder2001@gmail.com",
  phone: "+8801650288670",
  github: "https://github.com/isfak1537",
  linkedin: "https://www.linkedin.com/in/muhammad-isfak-0680ab336/",
  location: "Dhaka, Bangladesh",
  resumeUrl: `${import.meta.env.BASE_URL}resume/Isfak_CV_MAIN.pdf`,
  portfolioUrl: "https://isfak1537.github.io/portfolio/"
};
