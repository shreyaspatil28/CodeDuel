export const notFound = (req, res) => {
    res.status(404).json({ error: "Not found" });
}

export const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (Number.isInteger(err.status) && err.status >= 400 && err.status < 600) {
        res.status(err.status).json({ error: err.message });
        return;
    }

    res.status(500).json({ error: "Something went wrong" });
}