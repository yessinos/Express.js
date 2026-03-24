const checkDate = (req, res, next) => {
  const date = new Date();
  const day = date.getDay(); // 0 (Sunday) to 6 (Saturday)
  const hours = date.getHours(); // 0 to 23

  // Check if it's Saturday (6) or Sunday (0)

  if (day === 0 || day === 6 || hours < 9 || hours >= 17) {
    res.send(
      "Sorry, we are closed. Our working hours are Monday to Friday, 9 AM to 5 PM."
    );
  } else {
    next(); // Proceed to the next middleware or route handler
  }
};

module.exports = checkDate;
