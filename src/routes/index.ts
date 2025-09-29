import { Router } from "express";

import { usersRoutes } from "./users-routes";
import { sessionsRoutes } from "./sessions-routes";
import { teamsRoutes  } from "./teams-routes";
import { teamMembersRoutes } from "./team-members-routes";
import { taskRoutes } from "./task-router";

const routes = Router()
routes.use("/users", usersRoutes)
routes.use("/sessions", sessionsRoutes)
routes.use("/teams", teamsRoutes)
routes.use("/teamsmembers", teamMembersRoutes)
routes.use("/task", taskRoutes)


export {routes}