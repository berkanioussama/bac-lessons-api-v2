import { Hono } from "hono";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";
import { limiter } from "./shared/api/middlewares/rate-limiter";
import { compress } from '@hono/bun-compress'
import { subjectRoutes } from "./modules/subject/api/subject.routes";
import { lessonRoutes } from "./modules/lesson/api/lessons.routes";

const app = new Hono();

app.use(secureHeaders())
app.use(logger())
app.use(compress())

app.use("*", limiter)

app.route("/api/v1/subjects", subjectRoutes);
app.route("/api/v1/lessons", lessonRoutes);

app.get("/", (c) => c.json({ message: "API is running..." }))
app.notFound((c) => { return c.json({ message: 'No route found' }, 404) })

export default app;
