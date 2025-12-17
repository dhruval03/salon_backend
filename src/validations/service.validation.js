exports.createServiceValidation = (data) => {
  const { name, price, duration } = data;

  if (!name || !price || !duration) {
    return 'Name, price and duration are required';
  }

  if (price <= 0) {
    return 'Price must be greater than 0';
  }

  if (duration <= 0) {
    return 'Duration must be greater than 0';
  }

  return null;
};
