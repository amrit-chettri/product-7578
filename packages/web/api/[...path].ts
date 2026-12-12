import app from "../src/api";

export default {
  fetch(request: Request) {
    return app.fetch(request);
  },
};
