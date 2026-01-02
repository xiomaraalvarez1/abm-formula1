const ERROR_HANDLER = {
    CastError: (res) => res.status(400).send({ error: "el request no tiene el formato correcto" }),

    ValidationError: (res, error) => res.status(400).send({
        error: error.message
    }),

    SequelizeError: (res, error) => res.status(500).send({
        error: error.message
    }),

    defaultError: (res) => res.status(500).end()
};

export default (error, request, response, next) => {
    console.log("Error Handler");
    if (process.env.LOG === "true") {
        console.error(error.name);
    }
    const handler = ERROR_HANDLER[error.name] || ERROR_HANDLER.defaultError;
    handler(response, error);

    next();
};
