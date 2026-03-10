export const isEmail = (value) => {
  const re = /\S+@\S+\.\S+/;
  return re.test(value);
};

export const isStrongPassword = (value) => {
  // minimum 8 chars, at least one letter and one number
  return /(?=.{8,})(?=.*\d)(?=.*[a-zA-Z])/.test(value);
};
