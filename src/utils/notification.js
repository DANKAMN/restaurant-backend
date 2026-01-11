const sendNotification = (type, reservation) => {
  console.log(`[${type.toUpperCase()}] Notification sent to ${reservation.phone}`);
};

module.exports = sendNotification;
