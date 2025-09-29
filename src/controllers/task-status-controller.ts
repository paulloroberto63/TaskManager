import { Request, Response } from "express"
import { prisma } from "@/database/prisma"
import { z } from "zod"

class TaskStatusController {
  async update(request: Request, response: Response) {
    const paramsSchema = z.object({
      id: z.string().uuid(),
    })

    const bodySchema = z.object({
      status: z.enum(["pending", "in_progress", "completed"]),
    })

    const { id } = paramsSchema.parse(request.params)
    const { status} = bodySchema.parse(request.body)

    await prisma.tasks.update({
      data: {
        status,
     },
      where: {
        id,
      },
    })
    return response.json()
  }
}

export { TaskStatusController }