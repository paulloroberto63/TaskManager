import { Router } from "express";

import { TaskController } from "@/controllers/task-controller";
import { TaskStatusController } from "@/controllers/task-status-controller";
import { TaskPriorityController } from "@/controllers/task-priority-controller";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated";
import { verifyUserAuthorization } from "@/middlewares/verifyUserAuthorization";
import { TaskDescriptionController } from "@/controllers/task-description-controller";

const taskRoutes = Router()

const taskController = new TaskController()
const taskStatusController = new TaskStatusController()
const taskPriorityController = new TaskPriorityController()
const taskDescriptionController = new TaskDescriptionController()

taskRoutes.use(ensureAuthenticated)
taskRoutes.post("/", verifyUserAuthorization(["admin"]), taskController.create )
taskRoutes.get("/", taskController.index)
taskRoutes.delete("/:id", verifyUserAuthorization(["admin"]), taskController.remove)




taskRoutes.patch("/:id/status", verifyUserAuthorization(["admin"]), taskStatusController.update)
taskRoutes.patch("/:id/priority",verifyUserAuthorization(["admin"]), taskPriorityController.update)
taskRoutes.patch("/:id/description", taskDescriptionController.update)


export { taskRoutes }