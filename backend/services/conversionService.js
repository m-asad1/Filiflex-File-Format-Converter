import Conversion from "../models/ConversionModel.js";

export const logConversionService = async ({ userId, fromFormat, toFormat, fileName, outputFile }) => {
  return await Conversion.create({
    user: userId,       // must match "user" field in ConversionSchema
    fromFormat,
    toFormat,
    fileName,
    outputFile,
  });
};
