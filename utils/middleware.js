const ExpressError = require("./ExpressError.js");

function isJsonRequest(req) {
    return req.is(["application/json", "application/*+json"]) ||
        req.accepts(["html", "json"]) === "json";
}

function validate(schema) {
    return (req, res, next) => {
        const body = req.body && typeof req.body === "object" && !Array.isArray(req.body) ?
            req.body : undefined;
        const { error, value } = schema.validate(body, { abortEarly: false });
        if (error) {
            return next(new ExpressError(400, error.details.map(({ message }) => message).join("; ")));
        }

        req.body = value;
        next();
    };
}

module.exports = { isJsonRequest, validate };
