import * as en from './data/en';
import * as ko from './data/ko';

import {
  USER_BASE,
  EXPERIENCE_BASE,
  WORK_BASE,
  SOCIAL_BASE,
} from './data/base';

export function getData(locale) {
  const text = locale === 'ko' ? ko : en;

  return {
    user: {
      ...USER_BASE,
      ...text.USER[USER_BASE._id],
    },

    experience: EXPERIENCE_BASE.map((item) => ({
      ...item,
      ...text.EXPERIENCE_TEXT[item._id],
    })),

    work: WORK_BASE.map((item) => ({
      ...item,
      ...text.WORK_TEXT[item._id],
    })),

    social: SOCIAL_BASE.map((item) => ({
      ...item,
      ...text.SOCIAL_TEXT[item._id],
    })),
  };
}