class AuthController {
  constructor(userService) {
    this.userService = userService;
  }

  register = async (req, res, next) => {
    try {
      const result = await this.userService.register(req.body);
      return res.status(result.status).json(result.body);
    } catch (error) {
      return next(error);
    }
  };

  login = async (req, res, next) => {
    try {
      const result = await this.userService.login(req.body);
      return res.status(result.status).json(result.body);
    } catch (error) {
      return next(error);
    }
  };

  profile = async (req, res, next) => {
    try {
      const result = await this.userService.getProfile(req.user.userId);
      return res.status(result.status).json(result.body);
    } catch (error) {
      return next(error);
    }
  };

  logout = async (_req, res) => {
    return res.status(200).json({ message: 'Logout successful. Remove token on client side.' });
  };
}

module.exports = AuthController;
