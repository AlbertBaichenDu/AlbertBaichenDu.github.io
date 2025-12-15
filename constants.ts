// This file now only serves as a fallback or empty state definition.
// Actual content is loaded from public/content/

import { ProfileConfig } from './types';

export const INITIAL_PROFILE: ProfileConfig = {
  name: "Loading...",
  title: "",
  affiliation: "",
  social: {
    scholar: "",
    github: "",
    orcid: "",
    email: ""
  }
};
