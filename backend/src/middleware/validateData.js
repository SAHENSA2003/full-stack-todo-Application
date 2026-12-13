export const validate = (Schema) => async (req, res, next) => {
  try {
    req.body = await Schema.validate(req.body, { stripUnknown: true });
    next();
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.errors?.[0] || "Invalid input"
    });
  }
}
