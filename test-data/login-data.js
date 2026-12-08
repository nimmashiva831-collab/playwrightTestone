const loginData = {
  validUser: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  invalidUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    errorMessage: 'Epic sadface: Sorry, this user has been locked out.',
  },
};

module.exports = { loginData };