const checkFigtherTypes = (request, response, next) => {
  const Figther = request.body;
  const arrayOfValidation = [];

  if (typeof Figther.name !== 'string') arrayOfValidation.push('Name debe ser un String');
  if (typeof Figther.age !== 'number') arrayOfValidation.push('Age debe ser un number');
  if (typeof Figther.nationality !== 'string') arrayOfValidation.push('Nationality debe ser un string');
  if (typeof Figther.category !== 'string') arrayOfValidation.push('Category debe ser un String');
  if (typeof Figther.championships !== 'number') arrayOfValidation.push('championships debe ser un number');
  if (typeof Figther.wins !== 'number') arrayOfValidation.push('wins debe ser un number');
  if (typeof Figther.losses !== 'number') arrayOfValidation.push('losses debe ser un number');
  if (typeof Figther.nocauts !== 'number') arrayOfValidation.push('nocauts debe ser un number');
  if (typeof Figther.weight !== 'number') arrayOfValidation.push('weight debe ser un number');

  if (arrayOfValidation.length > 0) {
    return response.json({
      statusCode: 400,
      message: "Cometiste un error",
      arrayOfValidation
    });
  }

  next();
};

module.exports = { checkFigtherTypes };