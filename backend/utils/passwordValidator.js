module.exports = function isValidPassword(password) {
  const regex = /^(?=.*[\d\W]).{8,20}$/;
  return regex.test(password);
};
